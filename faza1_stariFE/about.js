
    const EMAILJS_PUBLIC_KEY  = '7wAt6Ti3c06UZafmt';   //
    const EMAILJS_SERVICE_ID  = 'service_ylpmerj';   
    const EMAILJS_TEMPLATE_ID = 'template_5nfacg8'; 

    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

    function sanitize(str) {
      const div = document.createElement('div');
      div.appendChild(document.createTextNode(str));
      return div.innerHTML;
    }

    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    async function sendMessage() {
      const name    = document.getElementById('from-name').value.trim();
      const email   = document.getElementById('from-email').value.trim();
      const subject = document.getElementById('subject').value;
      const message = document.getElementById('message').value.trim();
      const btn     = document.getElementById('send-btn');


      document.getElementById('alert-success').classList.remove('show');
      document.getElementById('alert-error').classList.remove('show');


      if (!name || !email || !subject || !message) {
        showAlert('error', 'Molimo popuni sva polja.');
        return;
      }

      if (!isValidEmail(email)) {
        showAlert('error', 'Unesi ispravnu email adresu.');
        return;
      }

      if (message.length < 10) {
        showAlert('error', 'Poruka je prekratka.');
        return;
      }

      btn.disabled = true;
      btn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
        Slanje...
      `;

      try {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
          from_name:    sanitize(name),
          from_email:   sanitize(email),
          subject:      sanitize(subject),
          message:      sanitize(message),
          reply_to:     sanitize(email)
        });

        showAlert('success', 'Poruka je uspešno poslata! Javićemo ti se uskoro.');


        document.getElementById('from-name').value    = '';
        document.getElementById('from-email').value   = '';
        document.getElementById('subject').value      = '';
        document.getElementById('message').value      = '';

      } catch (err) {
        showAlert('error', 'Greška pri slanju. Pokušaj ponovo.');
        console.error('EmailJS error:', err);
      } finally {
        btn.disabled = false;
        btn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
          Pošalji poruku
        `;
      }
    }

    function showAlert(type, msg) {
      const el = document.getElementById(`alert-${type}`);
      el.textContent = msg;
      el.classList.add('show');
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }