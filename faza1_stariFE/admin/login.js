  const API = 'https://nisevent-backend-production.up.railway.app';

    if (localStorage.getItem('token')) {
      window.location.href = 'dashboard.html';
    }

    // Enter 
    document.addEventListener('keydown', e => {
      if (e.key === 'Enter') login();
    });

    async function login() {
      const username = document.getElementById('username').value.trim();
      const password = document.getElementById('password').value;
      const btn = document.getElementById('login-btn');
      const errorMsg = document.getElementById('error-msg');

      if (!username || !password) return;

      btn.disabled = true;
      btn.textContent = 'Prijava...';
      errorMsg.classList.remove('show');

      try {
        const response = await fetch(`${API}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password })
        });

        if (response.ok) {
          const data = await response.json();
          localStorage.setItem('token', data.token);
          window.location.href = 'dashboard.html';
          alert('Uspešno ste se prijavili!');
        } else {
          errorMsg.classList.add('show');
          btn.disabled = false;
          btn.textContent = 'Prijavi se';
        }
      } catch (err) {
        errorMsg.textContent = 'Greška pri povezivanju sa serverom.';
        errorMsg.classList.add('show');
        btn.disabled = false;
        btn.textContent = 'Prijavi se';
      }
    }