const API = 'https://nisevent-backend-production.up.railway.app';
    const token = localStorage.getItem('token');
    if (!token) window.location.href = 'login.html';

    const headers = {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + token
    };

    const params = new URLSearchParams(window.location.search);
    const editId = params.get('id');
    let isFeatured = false;

    if (editId) {
      document.getElementById('page-title').textContent = 'Uredi događaj';
      document.getElementById('save-btn').textContent = 'Sačuvaj izmene';
    }

    async function loadSelects() {
      try {
        const [catRes, venueRes] = await Promise.all([
          fetch(`${API}/api/categories`, { headers }),
          fetch(`${API}/api/venues`, { headers })
        ]);
        const categories = await catRes.json();
        const venues = await venueRes.json();

        const catSelect = document.getElementById('category');
        categories.forEach(c => {
          catSelect.innerHTML += `<option value="${c.id}">${c.name}</option>`;
        });

        const venueSelect = document.getElementById('venue');
        venues.forEach(v => {
          venueSelect.innerHTML += `<option value="${v.id}">${v.name}</option>`;
        });

        if (editId) loadEvent();

      } catch (err) {
        console.error('Greška pri učitavanju:', err);
      }
    }

    async function loadEvent() {
      try {
        const res = await fetch(`${API}/api/events/${editId}`, { headers });
        const e = await res.json();

        document.getElementById('title').value = e.title || '';
        document.getElementById('description').value = e.description || '';
        document.getElementById('event-time').value = e.eventTime?.substring(0, 5) || '';

        // Datum
        if (e.eventDate) {
          let dateStr;
          if (Array.isArray(e.eventDate)) {
            const [y, m, d] = e.eventDate;
            dateStr = `${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
          } else {
            dateStr = e.eventDate;
          }
          document.getElementById('event-date').value = dateStr;
        }

        if (e.price === null || e.price === undefined) {
          document.getElementById('is-free').checked = true;
          document.getElementById('price').disabled = true;
        } else {
          document.getElementById('price').value = e.price;
        }

        if (e.category) document.getElementById('category').value = e.category.id;
        if (e.venue) document.getElementById('venue').value = e.venue.id;

        if (e.featured) {
          isFeatured = true;
          document.getElementById('featured-toggle').classList.add('on');
          document.getElementById('featured-wrap').classList.add('on');
        }

        if (e.imageUrl) {
          document.getElementById('image-preview').src = `http://localhost:8080${e.imageUrl}`;
          document.getElementById('image-preview').style.display = 'block';
          document.getElementById('upload-placeholder').style.display = 'none';
        }

      } catch (err) {
        console.error('Greška pri učitavanju događaja:', err);
      }
    }

    function toggleFeatured() {
      isFeatured = !isFeatured;
      document.getElementById('featured-toggle').classList.toggle('on', isFeatured);
      document.getElementById('featured-wrap').classList.toggle('on', isFeatured);
    }

    function handlePriceType(radio) {
  const wrap = document.getElementById('price-input-wrap');
  if (radio.value === 'known') {
    wrap.style.display = 'block';
    document.getElementById('price').disabled = false;
  } else {
    wrap.style.display = 'none';
    document.getElementById('price').value = '';
    document.getElementById('price').disabled = true;
  }
}
    async function saveEvent() {
      const title = document.getElementById('title').value.trim();
      const description = document.getElementById('description').value.trim();
      const eventDate = document.getElementById('event-date').value;
      const eventTime = document.getElementById('event-time').value;
      const categoryId = document.getElementById('category').value;
      const venueId = document.getElementById('venue').value;
      const priceType = document.querySelector('input[name="price-type"]:checked').value;
      const priceVal = document.getElementById('price').value;

      // Validacija
      if (!title || !eventDate || !eventTime || !categoryId || !venueId) {
        showAlert('error', 'Popuni sva obavezna polja (*).');
        return;
      }

      const btn = document.getElementById('save-btn');
      btn.disabled = true;
      btn.textContent = 'Čuvanje...';

      const payload = {
        title,
        description: description || null,
        eventDate,
        eventTime: eventTime + ':00',
        // known = vrednost, free = 0, unknown = null
        price: priceType === 'known' ? (priceVal ? parseFloat(priceVal) : null)
            : priceType === 'free'  ? 0
            : null,
        isFeatured,
        venue: { id: parseInt(venueId) },
        category: { id: parseInt(categoryId) }
    };

      try {
        const url = editId ? `${API}/api/events/${editId}` : `${API}/api/events`;
        const method = editId ? 'PUT' : 'POST';

        const res = await fetch(url, {
          method,
          headers,
          body: JSON.stringify(payload)
        });

        if (res.ok) {
          const savedEvent = await res.json();
          //upload slike
          const fileImage = document.getElementById('image-input').files[0];
          if(fileImage){
            const formData = new FormData();
            formData.append('image', fileImage);
            await fetch(`${API}/api/events/${savedEvent.id}/image`, {
              method: 'POST',
              headers: { 'Authorization': 'Bearer ' + token },
              body: formData
            });
          }

          showAlert('success', editId ? 'Događaj je uspešno ažuriran!' : 'Događaj je uspešno dodat!');
          setTimeout(() => window.location.href = 'dashboard.html', 1500);
        } else {
          throw new Error('Server error');
        }
      } catch (err) {
        showAlert('error', 'Greška pri čuvanju. Pokušaj ponovo.');
        btn.disabled = false;
        btn.textContent = editId ? 'Sačuvaj izmene' : 'Sačuvaj događaj';
      }
    }

    function showAlert(type, msg) {
      document.getElementById('alert-success').classList.remove('show');
      document.getElementById('alert-error').classList.remove('show');
      const el = document.getElementById(`alert-${type}`);
      el.textContent = msg;
      el.classList.add('show');
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function logout() {
      localStorage.removeItem('token');
      window.location.href = 'login12.html';
    }

    function previewImage(input) {
      if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = e => {
          document.getElementById('image-preview').src = e.target.result;
          document.getElementById('image-preview').style.display = 'block';
          document.getElementById('upload-placeholder').style.display = 'none';
        };
        reader.readAsDataURL(input.files[0]);
      }
    }

    function toggleFeatured() {
      isFeatured = !isFeatured;
      document.getElementById('featured-toggle').classList.toggle('on', isFeatured);
      document.getElementById('featured-wrap').classList.toggle('on', isFeatured);
      document.getElementById('image-section').style.display = isFeatured ? 'block' : 'none';
    }

    loadSelects();