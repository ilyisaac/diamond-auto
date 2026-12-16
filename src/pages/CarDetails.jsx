import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Photo from '../components/Photo';
import Seo from '../components/Seo';
import NotFound from './NotFound';
import { findCar } from '../data/inventory';
import { HIDDEN, carName, money, km } from '../data/helpers';
import { config } from '../data/config';
import { whatsappLink, carMessage } from '../data/whatsapp';

export default function CarDetails() {
  const car = findCar(useParams().slug);
  const [active, setActive] = useState(0);
  useEffect(() => { setActive(0); }, [car?.id]);
  if (!car) return <NotFound />;

  const name = `${car.year} ${carName(car)}`;
  const gone = HIDDEN.includes(car.status);
  const label = gone ? (car.status === 'sold' ? 'Sold' : 'Unavailable') : car.status === 'reserved' ? 'Reserved' : 'Available';
  const rows = [['Year', car.year], ['Mileage', km(car.mileage)], ['Transmission', car.transmission],
    ['Fuel type', car.fuel], ...(car.engine ? [['Engine capacity', car.engine]] : []), ['Stock number', car.id], ...(car.location ? [['Location', car.location]] : [])];

  return (
    <div className="wrap section">
      <Seo title={`${name} for ${money(car.price)}`} description={`${name}, ${km(car.mileage)}, ${car.transmission}, ${car.fuel}. ${money(car.price)} in Namibia.`} image={car.images[0]} />
      <p><Link to="/cars-for-sale">Back to all cars</Link></p>
      <div className="details">
        <div>
          <Photo src={car.images[active]} alt={`${name}, photo ${active + 1}`} eager />
          {car.images.length > 1 && (
            <div className="thumbs">
              {car.images.map((src, i) => (
                <button key={src} onClick={() => setActive(i)} aria-pressed={i === active} aria-label={`Show photo ${i + 1}`}>
                  <Photo src={src} alt={`${name} thumbnail ${i + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="summary">
          <span className={`status inline ${car.status}`}>{label}</span>
          <h1>{carName(car)}</h1>
          <p className="price big">{money(car.price)}{car.negotiable && <small> Negotiable</small>}</p>
          {gone ? (
            <>
              <p>This car is no longer available. We can ask the dealer about something similar.</p>
              <a className="btn wa" target="_blank" rel="noreferrer" href={whatsappLink(`Hello, I saw the ${name} (ref ${car.id}). Do you have something similar?`)}>Ask for a similar car</a>
            </>
          ) : (
            <>
              <a className="btn wa" target="_blank" rel="noreferrer" href={whatsappLink(carMessage(car))}>Enquire on WhatsApp</a>
              <a className="btn outline" href={`tel:${config.phoneNumber}`}>Call {config.phoneDisplay}</a>
            </>
          )}
          <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </div>
      <section className="description">
        <h2>Description</h2>
        <p>{car.description}</p>
        <p className="fine">Price and availability are subject to confirmation. {config.businessName} connects buyers with the vehicle dealer and takes no payments online.</p>
      </section>
    </div>
  );
}
