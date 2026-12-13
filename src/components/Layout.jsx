import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { config } from '../data/config';
import { whatsappLink, generalMessage } from '../data/whatsapp';

export function Logo() {
  const [first, ...rest] = config.businessName.split(' ');
  return (
    <Link to="/" className="logo">
      <svg viewBox="0 0 32 28" aria-hidden="true">
        <path d="M7 2h18l6 8-15 16L1 10z" fill="#8fb4ff" />
        <path d="M1 10h30L16 26z" fill="#2453d6" />
      </svg>
      <span><strong>{first}</strong> <small>{rest.join(' ')}</small></span>
    </Link>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <header className="header">
        <div className="wrap">
          <Logo />
          <nav aria-label="Main">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/cars-for-sale">Cars for sale</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
        </div>
      </header>

      {config.showSampleNotice && (
        <p className="notice">Sample cars and prices for testing. These vehicles are not for sale.</p>
      )}

      <main id="main"><Outlet /></main>

      <footer className="footer">
        <div className="wrap">
          <div>
            <Logo />
            <p>We advertise vehicles and connect buyers with the vehicle dealer. We do not necessarily own the vehicles listed. The dealer handles viewing, negotiation and sale.</p>
          </div>
          <div>
            <h2>Contact</h2>
            <p><a href={`tel:${config.phoneNumber}`}>Call {config.phoneDisplay}</a></p>
            <p><a href={whatsappLink(generalMessage)} target="_blank" rel="noreferrer">WhatsApp {config.whatsappDisplay}</a></p>
            <p>{config.location}</p>
          </div>
          <div>
            <h2>Please note</h2>
            <p>Prices and availability are subject to confirmation. No payments are taken on this website.</p>
          </div>
        </div>
        <p className="wrap copy">© {new Date().getFullYear()} {config.businessName}</p>
      </footer>
    </>
  );
}
