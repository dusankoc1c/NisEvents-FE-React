import { NavLink, useNavigate } from 'react-router';
import { removeToken } from '../utils/token.js';
import '../styles/admin-header.css';

function getLinkClass({ isActive }) {
  if (isActive) {
    return 'admin-nav-link admin-nav-link-active';
  }
  return 'admin-nav-link';
}

export const AdminHeader = () => {
  const navigate = useNavigate();

  function handleLogout() {
    removeToken();
    navigate('/admin/login');
  }

  return (
    <header className="admin-header">
      <div className="admin-header-inner">
        <div className="admin-header-brand">
          <div className="admin-header-logo">
            Niš<span>Events</span>
          </div>
          <span className="admin-header-badge">Admin</span>
        </div>

        <nav className="admin-header-nav">
          <NavLink to="/admin/dashboard" className={getLinkClass}>Događaji</NavLink>
          <NavLink to="/admin/venues" className={getLinkClass}>Mesta</NavLink>
          <button className="admin-header-logout" type="button" onClick={handleLogout}>
            Odjavi se
          </button>
        </nav>
      </div>
    </header>
  );
};