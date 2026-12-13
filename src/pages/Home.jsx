import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CarCard from '../components/CarCard';
import Seo from '../components/Seo';
import { listedCars, newestFirst } from '../data/inventory';
import { whatsappLink, generalMessage } from '../data/whatsapp';

export default function Home() {
  const navigate = useNavigate();
  const [make, setMake] = useState('');
  const [query, setQuery] = useState('');
  const makes = [...new Set(listedCars.map((c) => c.make))].sort();
  const featured = newestFirst(listedCars.filter((c) => c.featured)).slice(0, 3);
  // Cars already shown under Featured are not repeated here
  const recent = newestFirst(listedCars.filter((c) => !featured.includes(c))).slice(0, 3);

  const search = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (make) p.set('make', make);
    if (query.trim()) p.set('q', query.trim());
    navigate(`/cars-for-sale?${p}`);
  };

  return (
    <>
      <Seo description="Browse cars for sale in Namibia. Enquire on WhatsApp and we connect you with the vehicle dealer." />
      <section className="hero">
        <div className="wrap">
          <h1>Find Your Next Car.</h1>
          <p>Cars for sale in Namibia. Pick one, send us a WhatsApp and we connect you with the dealer.</p>
          <form className="search" onSubmit={search} role="search">
            <label>Make
              <select value={make} onChange={(e) => setMake(e.target.value)}>
                <option value="">Any make</option>
                {makes.map((m) => <option key={m}>{m}</option>)}
              </select>
            </label>
            <label>Model
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="e.g. Hilux" />
            </label>
            <button className="btn">Search cars</button>
          </form>
        </div>
      </section>

      {featured.length > 0 && (
        <section className="wrap section">
          <h2>Featured cars</h2>
          <div className="grid">{featured.map((c) => <CarCard key={c.id} car={c} />)}</div>
        </section>
      )}

      <section className="wrap section">
        {recent.length > 0 && (
          <>
            <h2>Recently added</h2>
            <div className="grid">{recent.map((c) => <CarCard key={c.id} car={c} />)}</div>
          </>
        )}
        {listedCars.length === 0 && <p>New cars are on the way. Message us and tell us what you need.</p>}
        <p className="center"><Link className="btn" to="/cars-for-sale">Browse all available cars</Link></p>
      </section>

      <section className="why">
        <div className="wrap">
          <h2>Why choose us</h2>
          <div><h3>Availability checked</h3><p>We confirm with the dealer before you travel to view a car.</p></div>
          <div><h3>Easy on WhatsApp</h3><p>Ask about any car in one tap. Your message already says which one.</p></div>
          <div><h3>Straight to the dealer</h3><p>The dealer handles your viewing, negotiation and sale. No payments happen on this site.</p></div>
        </div>
      </section>

      <section className="wrap section cta">
        <h2>Can't find the car you want?</h2>
        <p>Tell us the make, model and budget and we will ask the dealer.</p>
        <a className="btn wa" href={whatsappLink(generalMessage)} target="_blank" rel="noreferrer">Message us on WhatsApp</a>
      </section>
    </>
  );
}
