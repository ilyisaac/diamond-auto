import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

export default function NotFound() {
  return (
    <div className="wrap section">
      <Seo title="Page not found" />
      <h1>Page not found</h1>
      <p>That car or page is not listed. It may have been removed.</p>
      <p><Link className="btn" to="/cars-for-sale">See available cars</Link></p>
    </div>
  );
}
