import { useEffect, useState } from 'react';
import Seo from '../components/Seo';
import { config } from '../data/config';
import { carName, money } from '../data/helpers';
import { loadCars, publish } from '../admin/github';
import { preparePhoto } from '../admin/photos';

const TOKEN_KEY = 'diamond-admin-token';
const readToken = () => { try { return localStorage.getItem(TOKEN_KEY) || ''; } catch { return ''; } };
const saveToken = (t) => { try { localStorage.setItem(TOKEN_KEY, t); } catch { /* private mode: they will paste it again next time */ } };
const clearToken = () => { try { localStorage.removeItem(TOKEN_KEY); } catch { /* nothing to clear */ } };

const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD
const nextId = (cars) => {
  const highest = cars.reduce((max, c) => Math.max(max, Number(String(c.id).replace(/\D/g, '')) || 0), 0);
  return `car-${String(highest + 1).padStart(3, '0')}`;
};
const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function Admin() {
  const [token, setToken] = useState(readToken);
  const [cars, setCars] = useState(null);
  const [editing, setEditing] = useState(null); // null = list, 'new' = add form, or a car
  const [note, setNote] = useState('');
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  useEffect(() => {
    if (!token) return undefined;
    let live = true;
    setLoadError('');
    loadCars(token).then((list) => live && setCars(list)).catch((e) => live && setLoadError(e.message));
    return () => { live = false; };
  }, [token]);

  const disconnect = () => { clearToken(); setToken(''); setCars(null); setEditing(null); setNote(''); setLoadError(''); };
  const connect = (t) => { saveToken(t); setToken(t); };

  const save = async (message, build, done) => {
    const updated = await publish(token, message, build);
    setCars(updated);
    setNote(`Published: ${done}. Your website updates in about a minute.`);
    return updated;
  };

  let body;
  if (!token) body = <Connect onConnect={connect} />;
  else if (loadError) body = (
    <div className="admin-box">
      <p role="alert" className="error">{loadError}</p>
      <button className="btn outline" onClick={disconnect}>Disconnect and start again</button>
    </div>
  );
  else if (!cars) body = <p>Loading your cars...</p>;
  else if (editing) body = (
    <CarForm key={editing === 'new' ? 'new' : editing.id} car={editing === 'new' ? null : editing} cars={cars}
      onSave={save} onDone={() => { setEditing(null); window.scrollTo(0, 0); }} onCancel={() => setEditing(null)} />
  );
  else body = <CarList cars={cars} note={note} onSave={save} onEdit={setEditing} onAdd={() => { setNote(''); setEditing('new'); }} onDisconnect={disconnect} />;

  return (
    <div className="wrap section admin">
      <Seo title="Admin" description="Manage cars" />
      <h1>Manage cars</h1>
      {body}
    </div>
  );
}

function Connect({ onConnect }) {
  const [value, setValue] = useState('');
  const { owner, repo } = config.github;
  return (
    <div className="admin-box">
      <h2>Connect once on this device</h2>
      <p>This page saves your cars to GitHub using a private key called a token. You make it once, and only you will have it.</p>
      <ol>
        <li>Open <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noreferrer">GitHub token settings</a> and sign in.</li>
        <li>Name: <strong>Diamond admin</strong>. Expiration: choose the longest.</li>
        <li>Repository access: <strong>Only select repositories</strong>, then pick <strong>{owner}/{repo}</strong>.</li>
        <li>Under Repository permissions, set <strong>Contents</strong> to <strong>Read and write</strong>.</li>
        <li>Press <strong>Generate token</strong>, copy it (it starts with <code>github_pat_</code>) and paste it below.</li>
      </ol>
      <form onSubmit={(e) => { e.preventDefault(); if (value.trim()) onConnect(value.trim()); }}>
        <label>Token
          <input type="password" autoComplete="off" value={value} onChange={(e) => setValue(e.target.value)} placeholder="github_pat_..." />
        </label>
        <button className="btn">Connect</button>
      </form>
      <p className="fine">The token stays in this browser only. Do not share it. On a shared computer, press Disconnect when you finish.</p>
    </div>
  );
}

function CarList({ cars, note, onSave, onEdit, onAdd, onDisconnect }) {
  const [busyId, setBusyId] = useState('');
  const [error, setError] = useState('');

  const run = async (id, message, build, done) => {
    setBusyId(id); setError('');
    try { await onSave(message, build, done); } catch (e) { setError(e.message); } finally { setBusyId(''); }
  };
  const setStatus = (car, status) => run(car.id, `Mark ${carName(car)} ${status}`,
    (latest) => ({ cars: latest.map((c) => (c.id === car.id ? { ...c, status } : c)) }), `${carName(car)} is now ${status}`);
  const remove = (car) => {
    if (!window.confirm(`Delete ${car.year} ${carName(car)} for good? To keep the link working, choose "Sold" instead.`)) return;
    run(car.id, `Delete ${carName(car)}`, (latest) => {
      const rest = latest.filter((c) => c.id !== car.id);
      const used = new Set(rest.flatMap((c) => c.images || []));
      return { cars: rest, remove: (car.images || []).filter((p) => !used.has(p)).map((p) => `public${p}`) };
    }, `${carName(car)} deleted`);
  };

  return (
    <>
      <div className="admin-bar">
        <button className="btn" onClick={onAdd}>Add a car</button>
        <button className="btn outline" onClick={onDisconnect}>Disconnect</button>
      </div>
      {note && <p role="status" className="success">{note}</p>}
      {error && <p role="alert" className="error">{error}</p>}
      {cars.length === 0 && <p>No cars yet. Press "Add a car".</p>}
      <ul className="admin-list">
        {cars.map((car) => (
          <li key={car.id} className={busyId === car.id ? 'busy' : ''}>
            <img src={car.images?.[0] || ''} alt="" onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }} />
            <div>
              <strong>{car.year} {carName(car)}</strong>
              <span>{money(car.price)} · {car.id}</span>
              <label className="inline">Status
                <select value={car.status} disabled={!!busyId} onChange={(e) => setStatus(car, e.target.value)}>
                  <option value="available">Available</option>
                  <option value="reserved">Reserved</option>
                  <option value="sold">Sold</option>
                  <option value="unavailable">Unavailable</option>
                </select>
              </label>
            </div>
            <div className="admin-actions">
              <button className="btn outline" disabled={!!busyId} onClick={() => onEdit(car)}>Edit</button>
              <button className="btn outline danger" disabled={!!busyId} onClick={() => remove(car)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
      <p className="fine">Sold and unavailable cars are hidden from the website lists. {busyId && 'Saving...'}</p>
    </>
  );
}

const blank = (cars) => ({
  make: '', model: '', year: '', price: '', negotiable: false, mileage: '', transmission: 'Automatic', fuel: 'Petrol',
  engine: '', location: cars[0]?.location || '', description: '', status: 'available', featured: true,
});

function CarForm({ car, cars, onSave, onDone, onCancel }) {
  const [f, setF] = useState(() => (car ? { ...car, year: String(car.year), price: String(car.price), mileage: String(car.mileage) } : blank(cars)));
  const [photos, setPhotos] = useState(() => (car?.images || []).map((path) => ({ key: path, path, url: path })));
  const [preparing, setPreparing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const bind = (k) => ({ value: f[k], onChange: (e) => setF({ ...f, [k]: e.target.value }) });
  const makes = [...new Set(cars.map((c) => c.make))];

  const addPhotos = async (e) => {
    const files = [...e.target.files];
    e.target.value = '';
    if (!files.length) return;
    setPreparing(true); setError('');
    try {
      const ready = [];
      for (const file of files) ready.push({ key: `${Date.now()}-${ready.length}-${file.name}`, ...(await preparePhoto(file)) });
      setPhotos((list) => [...list, ...ready]);
    } catch (err) { setError(err.message); } finally { setPreparing(false); }
  };
  const move = (i, by) => setPhotos((list) => {
    const next = [...list]; const j = i + by;
    if (j < 0 || j >= next.length) return list;
    [next[i], next[j]] = [next[j], next[i]];
    return next;
  });
  const drop = (i) => setPhotos((list) => list.filter((_, n) => n !== i));

  const problem = () => {
    const year = Number(f.year), price = Number(f.price), mileage = Number(f.mileage);
    if (!f.make.trim() || !f.model.trim()) return 'Enter the make and model.';
    if (!(year >= 1980 && year <= new Date().getFullYear() + 1)) return 'Enter a real year, for example 2017.';
    if (!(price > 0)) return 'Enter the price as a number, for example 285000.';
    if (f.mileage === '' || !(mileage >= 0)) return 'Enter the mileage in km as a number, for example 129000.';
    if (!f.description.trim()) return 'Add a short description.';
    return '';
  };

  const submit = async (e) => {
    e.preventDefault();
    const issue = problem();
    if (issue) { setError(issue); return; }
    setBusy(true); setError('');
    const stamp = Date.now().toString(36);
    const base = slug(`${f.make} ${f.model} ${f.year}`);
    const add = [];
    const images = photos.map((p, i) => {
      if (p.path) return p.path;
      const path = `/cars/${base}-${stamp}${i + 1}.jpg`;
      add.push({ path: `public${path}`, base64: p.base64 });
      return path;
    });
    const clean = {
      make: f.make.trim(), model: f.model.trim(), year: Number(f.year), price: Number(f.price), negotiable: !!f.negotiable,
      mileage: Number(f.mileage), transmission: f.transmission, fuel: f.fuel, engine: f.engine.trim(), location: f.location.trim(),
      images, description: f.description.trim(), status: f.status, featured: !!f.featured,
    };
    const name = `${clean.year} ${clean.make} ${clean.model}`;
    try {
      await onSave(`${car ? 'Update' : 'Add'} ${name}`, (latest) => {
        if (!car) {
          const entry = { id: nextId(latest), ...clean, added: today() };
          return { cars: [entry, ...latest], add };
        }
        const old = latest.find((c) => c.id === car.id) || car;
        const entry = { ...old, ...clean };
        const list = latest.some((c) => c.id === car.id) ? latest.map((c) => (c.id === car.id ? entry : c)) : [entry, ...latest];
        const used = new Set(list.flatMap((c) => c.images || []));
        const gone = (old.images || []).filter((p) => !images.includes(p) && !used.has(p));
        return { cars: list, add, remove: gone.map((p) => `public${p}`) };
      }, `${name} ${car ? 'updated' : 'added'}`);
      onDone();
    } catch (err) { setError(err.message); setBusy(false); }
  };

  return (
    <form className="admin-form" onSubmit={submit}>
      <h2>{car ? `Edit ${car.year} ${carName(car)}` : 'Add a car'}</h2>

      <fieldset>
        <legend>Photos</legend>
        <p className="fine">The first photo is the main one. Photos are shrunk automatically.</p>
        <ul className="admin-photos">
          {photos.map((p, i) => (
            <li key={p.key}>
              <img src={p.url} alt={`Photo ${i + 1}`} onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }} />
              <span>{i === 0 ? 'Main photo' : `Photo ${i + 1}`}</span>
              <div>
                <button type="button" aria-label={`Move photo ${i + 1} earlier`} disabled={i === 0} onClick={() => move(i, -1)}>◀</button>
                <button type="button" aria-label={`Move photo ${i + 1} later`} disabled={i === photos.length - 1} onClick={() => move(i, 1)}>▶</button>
                <button type="button" aria-label={`Remove photo ${i + 1}`} onClick={() => drop(i)}>Remove</button>
              </div>
            </li>
          ))}
        </ul>
        <label className="btn outline file">{preparing ? 'Preparing photos...' : 'Add photos'}
          <input type="file" accept="image/*" multiple onChange={addPhotos} disabled={preparing} hidden />
        </label>
      </fieldset>

      <div className="admin-grid">
        <label>Make<input list="makes" required {...bind('make')} placeholder="Audi" /></label>
        <datalist id="makes">{makes.map((m) => <option key={m} value={m} />)}</datalist>
        <label>Model<input required {...bind('model')} placeholder="S7" /></label>
        <label>Year<input type="number" inputMode="numeric" required {...bind('year')} placeholder="2017" /></label>
        <label>Price (N$)<input type="number" inputMode="numeric" required {...bind('price')} placeholder="285000" /></label>
        <label>Mileage (km)<input type="number" inputMode="numeric" required {...bind('mileage')} placeholder="129000" /></label>
        <label>Transmission
          <select {...bind('transmission')}><option>Automatic</option><option>Manual</option></select>
        </label>
        <label>Fuel type
          <select {...bind('fuel')}><option>Petrol</option><option>Diesel</option><option>Hybrid</option><option>Electric</option></select>
        </label>
        <label>Engine (optional)<input {...bind('engine')} placeholder="4.0L V8 biturbo" /></label>
        <label>Where to view it<input {...bind('location')} placeholder="Windhoek" /></label>
        <label>Status
          <select {...bind('status')}><option value="available">Available</option><option value="reserved">Reserved</option><option value="sold">Sold</option><option value="unavailable">Unavailable</option></select>
        </label>
      </div>
      <label>Description<textarea rows="5" required {...bind('description')} placeholder="Condition, extras, service history..." /></label>
      <label className="check"><input type="checkbox" checked={f.negotiable} onChange={(e) => setF({ ...f, negotiable: e.target.checked })} /> Price is negotiable</label>
      <label className="check"><input type="checkbox" checked={f.featured} onChange={(e) => setF({ ...f, featured: e.target.checked })} /> Show in "Featured cars" on the homepage</label>

      {error && <p role="alert" className="error">{error}</p>}
      <div className="admin-bar">
        <button className="btn" disabled={busy || preparing}>{busy ? 'Publishing...' : 'Publish'}</button>
        <button type="button" className="btn outline" disabled={busy} onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
