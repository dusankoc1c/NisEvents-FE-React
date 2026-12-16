import {useNavigate} from 'react-router';
import {removeToken} from '../utils/token.js';
import '../styles/admin-header.css';

export const AdminHeader = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        removeToken();
        navigate('/admin/login');
    };

    
  return (
    <header className="admin-header">
      <div className="admin-header-logo">
        Niš<span>Events</span>
        <span className="admin-header-badge">Admin</span>
      </div>

      <button className="admin-header-logout" type="button" onClick={handleLogout}>
        Odjavi se
      </button>
    </header>
  );
}