import { Link } from 'react-router';

export const SiteNav = () => {
  return (
    <nav className="site-nav" aria-label="Glavna navigacija">
      <Link className="site-nav-logo" to="/">
        <img className="site-nav-logo-image" src="/logo.png" alt="" />
        <span>
          Niš<em>Events</em>
        </span>
      </Link>

      <div className="site-nav-right">
        <a
          className="site-nav-instagram"
          href="https://www.instagram.com/nisevents.018"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="NišEvents Instagram"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
          </svg>
        </a>
        <Link className="site-nav-link" to="/">Događaji</Link>
        <Link className="site-nav-link" to="/about">Kontakt</Link>
      </div>
    </nav>
  );
};