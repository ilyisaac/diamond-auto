import { Link } from 'react-router-dom';
import Photo from './Photo';
import { carName, carPath, money, km } from '../data/helpers';

export default function CarCard({ car }) {
  return (
    <article className="card">
      <Link to={carPath(car)} tabIndex="-1" aria-hidden="true">
        <Photo src={car.images[0]} alt={`${car.year} ${carName(car)}`} />
      </Link>
      <span className={`status ${car.status}`}>{car.status === 'reserved' ? 'Reserved' : 'Available'}</span>
      <div className="card-body">
        <h3>{carName(car)}</h3>
        <p className="price">{money(car.price)}{car.negotiable && <small> Negotiable</small>}</p>
        <ul className="specs">
          <li>{car.year}</li>
          <li>{km(car.mileage)}</li>
          <li>{car.transmission}</li>
          <li>{car.fuel}</li>
        </ul>
        <Link className="btn outline" to={carPath(car)} aria-label={`View details for ${car.year} ${carName(car)}`}>View details</Link>
      </div>
    </article>
  );
}
