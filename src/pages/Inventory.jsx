import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CarCard from '../components/CarCard';
import Seo from '../components/Seo';
import { listedCars, newestFirst } from '../data/inventory';

const unique = (key) => [...new Set(listedCars.map((c) => c[key]))].sort();

export default function Inventory() {
  // Filters live in the link, so a filtered list can be shared and "Back" works.
  const [params, setParams] = useSearchParams();
  const [open, setOpen] = useState(false);
  const get = (k) => params.get(k) || '';
  const set = (k, v) => {
    const next = new URLSearchParams(params);
    v ? next.set(k, v) : next.delete(k);
    setParams(next, { replace: true });
  };

  const q = get('q').toLowerCase();
  let results = newestFirst(listedCars).filter((c) =>
    (!q || `${c.make} ${c.model}`.toLowerCase().includes(q)) &&
    (!get('make') || c.make === get('make')) &&
    (!get('min') || c.price >= Number(get('min'))) &&
    (!get('max') || c.price <= Number(get('max'))) &&
    (!get('year') || c.year >= Number(get('year'))) &&
    (!get('transmission') || c.transmission === get('transmission')) &&
    (!get('fuel') || c.fuel === get('fuel'))
  );
  if (get('sort') === 'low') results = [...results].sort((a, b) => a.price - b.price);
  if (get('sort') === 'high') results = [...results].sort((a, b) => b.price - a.price);

  const select = (key, label, any, options) => (
    <label>{label}
      <select value={get(key)} onChange={(e) => set(key, e.target.value)}>
        <option value="">{any}</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
  const number = (key, label, hint) => (
    <label>{label}
      <input type="number" inputMode="numeric" min="0" placeholder={hint} value={get(key)} onChange={(e) => set(key, e.target.value)} />
    </label>
  );

  return (
    <div className="wrap section">
      <Seo title="Cars for sale" description="Used cars for sale in Namibia. Filter by make, price, year, transmission and fuel type." />
      <h1>Cars for sale</h1>
      <button className="btn outline filter-toggle" aria-expanded={open} aria-controls="filters" onClick={() => setOpen(!open)}>
        {open ? 'Hide filters' : 'Show filters'}
      </button>
      <div className="inventory">
        <form id="filters" className={`filters ${open ? 'open' : ''}`} onSubmit={(e) => e.preventDefault()}>
          <label>Search make or model
            <input value={get('q')} onChange={(e) => set('q', e.target.value)} />
          </label>
          {select('make', 'Make', 'Any make', unique('make'))}
          {number('min', 'Minimum price (N$)', 'No minimum')}
          {number('max', 'Maximum price (N$)', 'No maximum')}
          {select('year', 'Year from', 'Any year', unique('year').reverse())}
          {select('transmission', 'Transmission', 'Any', unique('transmission'))}
          {select('fuel', 'Fuel type', 'Any', unique('fuel'))}
          <button type="button" className="btn outline" onClick={() => setParams({})}>Clear filters</button>
        </form>
        <div>
          <div className="toolbar">
            <p aria-live="polite">{results.length} {results.length === 1 ? 'car' : 'cars'}</p>
            <label>Sort by
              <select value={get('sort')} onChange={(e) => set('sort', e.target.value)}>
                <option value="">Newest listings</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
              </select>
            </label>
          </div>
          {results.length ? (
            <div className="grid">{results.map((c) => <CarCard key={c.id} car={c} />)}</div>
          ) : <p>No cars match these filters. Clear the filters or message us with what you need.</p>}
          <p className="fine">Prices and availability are subject to confirmation.</p>
        </div>
      </div>
    </div>
  );
}
