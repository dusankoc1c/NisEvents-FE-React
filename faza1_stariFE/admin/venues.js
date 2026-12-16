const API = 'https://nisevent-backend-production.up.railway.app';
const token = localStorage.getItem("token");
if(!token) window.location.href = 'login.html';
let editId = null;

const headers = {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + token
};

let allVenues = [];

async function loadVenues() {
  try {
    const res = await fetch(`${API}/api/venues`, { headers });
    if (res.status === 401) { logout(); return; }
    allVenues = await res.json();
    renderVenues(allVenues);
  } catch (err) {
    document.getElementById('loading').textContent = 'Greška pri učitavanju.';
  }
}

function searchVenues(query) {
  const q = query.toLowerCase().trim();
  if (!q) {
    renderVenues(allVenues);
    return;
  }
  const filtered = allVenues.filter(v =>
    v.name.toLowerCase().includes(q) ||
    v.address?.toLowerCase().includes(q)
  );
  renderVenues(filtered);
}

async function renderVenues(venues) {
    const loading = document.getElementById('loading');
    const table = document.getElementById('venues-table');
    const empty = document.getElementById('empty-state');
    const tbody = document.getElementById('venues-body');

    if(venues.length === 0) {
        loading.style.display = 'none';
        empty.style.display = 'block';
        table.style.display = 'none';
        return;
    }

    loading.style.display = 'none';
    empty.style.display = 'none';
    table.style.display = 'table';

    tbody.innerHTML = venues.map(v => `<tr>
          <td><div class="td-name">${v.name}</div></td>
          <td>
            <div>${v.address || '—'}</div>
            ${v.mapsUrl ? `<div class="td-sub"><a href="${v.mapsUrl}" target="_blank" style="color:var(--accent);">📍 Mapa</a></div>` : ''}
          </td>
          <td>
            <div>${v.googleRating ? `⭐ ${v.googleRating}` : '—'}</div>
          </td>
          <td>
            <div class="action-btns">
              <button class="btn-edit" onclick="editVenue(${v.id}, '${escapeStr(v.name)}', '${escapeStr(v.address)}', '${escapeStr(v.mapsUrl)}', ${v.googleRating || null})">Uredi</button>
              <button class="btn-delete" onclick="confirmDelete(${v.id})">Obriši</button>
            </div>
          </td>
        </tr>
      `).join('');
}

function escapeStr(str) {
    return str ? str.replace(/'/g, "\\'").replace(/"/g, '\\"') : '';
}

function editVenue(id, name, address, mapsUrl, googleRating) {
    editId = id;
    document.getElementById('name').value = name;
    document.getElementById('address').value = address || '';
    document.getElementById('maps-url').value = mapsUrl || '';
    document.getElementById('input-rating').value = googleRating || '';

    document.getElementById('form-title').textContent = 'Uredi mesto';
    document.getElementById('save-btn').textContent = 'Sačuvaj izmene';
    document.getElementById('cancel-btn').classList.add('show');
    document.getElementById('name').focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetForm() {
    editId = null;
    document.getElementById('name').value = '';
    document.getElementById('address').value = '';
    document.getElementById('maps-url').value = '';
    document.getElementById('input-rating').value = '';
    document.getElementById('form-title').textContent = 'Dodaj mesto';
    document.getElementById('save-btn').textContent = 'Dodaj mesto';
    document.getElementById('cancel-btn').classList.remove('show');
    hideAlerts();
}

async function saveVenue() {
    const name = document.getElementById('name').value.trim();
    const address = document.getElementById('address').value.trim();
    const mapsUrl = document.getElementById('maps-url').value.trim();
    const ratingVal = document.getElementById('input-rating').value.trim();

    if (!name) {
        showAlert('error', 'Naziv mesta je obavezan.');
        return;
    }

    const btn = document.getElementById('save-btn');
    btn.disabled = true;
    btn.textContent = 'Čuvanje...';

    const payload = {
        name,
        address: address || null,
        mapsUrl: mapsUrl || null,
        googleRating: ratingVal ? parseFloat(ratingVal) : null
    };

    try {
        const url = editId ? `${API}/api/venues/${editId}` : `${API}/api/venues`;
        const method = editId ? 'PUT' : 'POST';

        const res = await fetch(url, { method, headers, body: JSON.stringify(payload) });
        if (res.ok) {
            showAlert('success', editId ? 'Mesto je uspešno ažurirano!' : 'Mesto je uspešno dodato!');
            resetForm();
            loadVenues();
        } else {
            showAlert('error', 'Greška pri čuvanju. Pokušaj ponovo.');
        }
    } catch(err) {
        showAlert('error', 'Greška pri čuvanju. Pokušaj ponovo.');
    } finally {
        btn.disabled = false;
        btn.textContent = editId ? 'Sačuvaj izmene' : 'Dodaj mesto';
    }
}

function confirmDelete(id) {
    document.getElementById('modal').classList.add('show');
    document.getElementById('confirm-delete-btn').onclick = () => deleteVenue(id);
}

function closeModal() {
    document.getElementById('modal').classList.remove('show');
}

async function deleteVenue(id) {
    try {
        const res = await fetch(`${API}/api/venues/${id}`, { method: 'DELETE', headers });
        if (res.ok) {
            closeModal();
            loadVenues();
        } else {
            closeModal();
            showAlert('error', 'Greška pri brisanju. Pokušaj ponovo.');
        }
    } catch(err) {
        showAlert('error', 'Greška pri brisanju sa servera.');
        closeModal();
    }
}

function showAlert(type, msg) {
    hideAlerts();
    const el = document.getElementById(`alert-${type}`);
    el.textContent = msg;
    el.classList.add('show');
}

function hideAlerts() {
    document.getElementById('alert-success').classList.remove('show');
    document.getElementById('alert-error').classList.remove('show');
}

function logout() {
    localStorage.removeItem('token');
    window.location.href = 'login.html';
}

loadVenues();