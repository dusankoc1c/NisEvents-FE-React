import { Link } from 'react-router';

export const SiteFooter = () => {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-logo">
          <img className="site-footer-logo-image" src="/logo.png" alt="NišEvents logo" />
          <span>
            Niš<em>Events</em>
          </span>
        </div>

        <nav className="site-footer-links" aria-label="Footer navigacija">
          <Link to="/">Događaji</Link>
          <Link to="/about">O nama</Link>
          <Link to="/about#kontakt">Kontakt</Link>
          <Link to="/admin/login">Admin</Link>
        </nav>

        <p className="site-footer-copy">
          © 2026 NišEvents — Dešavanja u Nišu · Developed by{' '}
          <a href="https://www.dk3development.net" target="_blank" rel="noopener noreferrer">
            DK3Development Studio
          </a>
        </p>
      </div>
    </footer>
  );
};