import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router';
import { loginRequest } from '../../api/apiAuth.js';
import { getToken, saveToken } from '../../utils/token.js';
import '../../styles/login.css';

export const LoginPage = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    // vec prijavljen ?

    const savedToken = getToken();
    if(savedToken) {
        return <Navigate to="/admin/DashboardPage"  />;
    }

    //slanje forme
    async function handleSubmit(event) {
        event.preventDefault();
        const cleanUsername = username.trim();
        if(cleanUsername === '' || password === '') {
            setError('Unesite ime i lozinku');
            return;
        }
        setIsLoading(true);
        setError('');
        try {
            const token = await loginRequest(cleanUsername, password);
            saveToken(token);
            navigate('/admin/dashboard');
        } catch (error) {
            if(error.message === 'INVALID_CREDENTIALS') {
                setError('Neispravno korisničko ime ili lozinka');
            }else{
                setError('Došlo je do greške. Pokušajte ponovo.');
            }
        } finally {
            setIsLoading(false);
        }
    }

    // priprema za prikaz
    let passwordType = 'password';
    let toggleText = 'Prikaži lozinku';
if(showPassword) {
    passwordType = 'text';
    toggleText = 'Sakrij lozinku';
}

    let buttonText = 'Prijavi se';
    if(isLoading) {
        buttonText = 'Učitavanje...';
    }

    let errorBox = null;
    if(error !== '') {
        errorBox = ( <div className="login-error" role = "alert">{error}</div> );
    }

    //prikaz 
    return (
        <div className="login-page">
      <div className="login-card">
        <span className="login-badge">Admin panel</span>
        <div className="login-logo">
          Niš<span>Events</span>
        </div>
        <p className="login-sub">Pristup samo za ovlašćene osobe</p>

        {errorBox}

        {/* onSubmit hvata i klik na dugme i Enter (zamena za keydown listener) */}
        <form onSubmit={handleSubmit}>
          <div className="login-field">
            <label className="login-label" htmlFor="username">Korisničko ime</label>
            <input
              className="login-input"
              id="username"
              type="text"
              placeholder="admin"
              autoComplete="username"
              autoFocus
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </div>

          <div className="login-field">
            <label className="login-label" htmlFor="password">Lozinka</label>
            <div className="login-password-wrap">
              <input
                className="login-input login-input-password"
                id="password"
                type={passwordType}
                placeholder="••••••••"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              <button
                type="button"
                className="login-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {toggleText}
              </button>
            </div>
          </div>

          <button className="login-button" type="submit" disabled={isLoading}>
            {buttonText}
          </button>
        </form>
      </div>

      <Link className="login-back" to="/">← Nazad na sajt</Link>
    </div>
    );

}