const API = 'https://nisevent-backend-production.up.railway.app';
const params = new URLSearchParams(window.location.search);
const eventId = params.get('id');
if (!eventId) window.location.href = 'index.html';

/* ── HELPERS ── */
function isEventPast(dateVal) {
  if (!dateVal) return false;
  let y, m, d;
  if (Array.isArray(dateVal)) { [y, m, d] = dateVal; }
  else { [y, m, d] = dateVal.split('-').map(Number); }
  
  const eventDate = new Date(y, m - 1, d);
  const now = new Date();
  

  const cutoff = new Date();
  if (now.getHours() < 3) {

    cutoff.setDate(cutoff.getDate() - 1);
  }
  cutoff.setHours(0, 0, 0, 0);
  
  return eventDate < cutoff;
}

function formatFullDate(d) {
  if (!d) return '—';
  let y, m, day;
  if (Array.isArray(d)) { [y, m, day] = d; }
  else { [y, m, day] = d.split('-').map(Number); }
  return new Date(y, m - 1, day).toLocaleDateString('sr-Latn-RS', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
}

function formatPrice(price) {
  if (price === null || price === undefined) return 'Nepoznata cena';
  if (price === 0) return 'Besplatno';
  return Number(price).toLocaleString('sr-Latn-RS') + ' din';
}

function getPriceClass(price) {
  if (price === null || price === undefined) return 'price-tba';
  if (price === 0) return 'price-free';
  return '';
}

/* ── LOAD ── */
async function loadEvent() {
  try {
    const [eventRes, allEventsRes] = await Promise.all([
      fetch(`${API}/api/events/${eventId}`),
      fetch(`${API}/api/events`)
    ]);

    const event = await eventRes.json();
    const allEvents = await allEventsRes.json();

    document.title = `${event.title} — NišEvents`;

    const hero = document.getElementById('event-hero');
    if (event.imageUrl) {
      hero.innerHTML = `<img src="${event.imageUrl.startsWith('http') ? event.imageUrl : API + event.imageUrl}" alt="${event.title}" />`;
    } else {
      hero.innerHTML = `
        <div class="event-hero-placeholder">
          <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
        </div>`;
    }

    const others = allEvents
      .filter(e => e.id !== parseInt(eventId) && !isEventPast(e.eventDate))
      .slice(0, 3);

    renderEvent(event, others);

  } catch (err) {
    document.getElementById('content-wrap').innerHTML =
      '<div class="loading">Greška pri učitavanju.</div>';
  }
}

function shareEvent(title) {
  const url = window.location.href;
  const text = `${title} — Pogledaj na NišEvents!`;

  if (navigator.share) {
    navigator.share({ title, text, url }).catch(() => {});
  } else {
    navigator.clipboard.writeText(url).then(() => {
      const btn = document.querySelector('.share-btn');
      btn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        Link kopiran!
      `;
      setTimeout(() => {
        btn.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>
          Podeli
        `;
      }, 2000);
    });
  }
}

/* ── RENDER ── */
function renderEvent(e, others) {
  const wrap = document.getElementById('content-wrap');
  const past = isEventPast(e.eventDate);

  wrap.innerHTML = `
    <div class="event-header">
      <div class="event-cat">${e.category?.name || '—'}</div>
      <h1 class="event-title">${e.title}</h1>
      <button class="share-btn" onclick="shareEvent('${e.title.replace(/'/g, "\\'")}')">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>
        Podeli
      </button>
      ${past ? `<div class="past-badge">Ovaj događaj je završen</div>` : ''}
    </div>

    <div class="info-grid">

      <div class="info-card">
        <div class="info-card-inner">
          <div class="info-label">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
            Datum
          </div>
          <div class="info-value">${formatFullDate(e.eventDate)}</div>
        </div>
      </div>

      <div class="info-card">
        <div class="info-card-inner">
          <div class="info-label">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            Vreme početka
          </div>
          <div class="info-value">${e.eventTime?.substring(0,5)}h</div>
        </div>
      </div>

      <div class="info-card">
        <div class="info-card-inner">
          <div class="info-label">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            Mesto
          </div>
          <div class="info-value">${e.venue?.name || '—'}</div>
          ${e.venue?.googleRating ? `
            <div style="display:inline-flex;align-items:center;gap:0.35rem;margin-top:0.4rem;
              background:rgba(212,168,67,0.1);border:1px solid rgba(212,168,67,0.25);
              padding:0.25rem 0.75rem;border-radius:999px;">
              <span style="color:var(--gold);font-size:0.95rem;">⭐</span>
              <span style="color:var(--gold);font-size:0.85rem;font-weight:700;">${e.venue.googleRating}</span>
              <span style="color:var(--muted);font-size:0.72rem;">Google ocena</span>
            </div>
          ` : ''}
          ${e.venue?.address ? `<div class="info-sub">${e.venue.address}</div>` : ''}
          ${e.venue?.mapsUrl ? `<a class="maps-link" href="${e.venue.mapsUrl}" target="_blank">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" x2="9" y1="3" y2="18"/><line x1="15" x2="15" y1="6" y2="21"/></svg>
            Pogledaj na mapi
          </a>` : ''}
        </div>
      </div>

      <div class="info-card info-card-price">
        <div class="info-card-inner">
          <div class="info-label">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/></svg>
            Cena ulaznice
          </div>
          <div class="info-value price-value ${getPriceClass(e.price)}">${formatPrice(e.price)}</div>
        </div>
      </div>

    </div>

    ${e.description ? `
      <div class="description-section">
        <div class="description-header">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#D4A843" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
          <span class="section-label">O događaju</span>
        </div>
        <div class="description-text">${e.description}</div>
      </div>
    ` : ''}

    ${others.length > 0 ? `
      <div class="other-events">
        <div class="other-title">Drugi <span>događaji</span></div>
        <div class="other-grid">
          ${others.map(o => `
            <div class="other-card" onclick="window.location.href='event-details.html?id=${o.id}'">
              ${o.imageUrl
                ? `<img class="other-card-img" src="${o.imageUrl.startsWith('http') ? o.imageUrl : API + o.imageUrl}" alt="${o.title}" />`
                : `<div class="other-card-placeholder">
                    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
                   </div>`
              }
              <div class="other-card-body">
                <div class="other-card-cat">${o.category?.name || '—'}</div>
                <div class="other-card-title">${o.title}</div>
                <div class="other-card-meta">${formatFullDate(o.eventDate)} · ${o.eventTime?.substring(0,5)}h · ${o.venue?.name || '—'}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    ` : ''}
  `;
}

loadEvent();