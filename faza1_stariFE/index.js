const API = 'https://nisevent-backend-production.up.railway.app';

/* ── COUNTDOWN — nezavisan od backenda ── */
function startCountdown() {
  const eventDate = new Date('2026-07-24T20:00:00');
  const section = document.getElementById('event-countdown-section');

  function update() {
    const now = new Date();
    const diff = eventDate - now;

    if (diff <= 0) {
      if (section) section.style.display = 'none';
      return;
    }

    if (section) section.style.display = 'flex';

    const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('cd-days').textContent    = String(days).padStart(2, '0');
    document.getElementById('cd-hours').textContent   = String(hours).padStart(2, '0');
    document.getElementById('cd-minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('cd-seconds').textContent = String(seconds).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

// Pozovi odmah — ne ceka backend
startCountdown();

/* ── HELPERI ── */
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

function getDay(d) {
  if (!d) return '—';
  return Array.isArray(d) ? d[2] : parseInt(d.split('-')[2]);
}

function getMonth(d) {
  if (!d) return '—';
  const months = ['Jan','Feb','Mar','Apr','Maj','Jun','Jul','Avg','Sep','Okt','Nov','Dec'];
  const m = Array.isArray(d) ? d[1] : parseInt(d.split('-')[1]);
  return months[m - 1];
}

function formatDate(d) {
  if (!d) return '—';
  let y, m, day;
  if (Array.isArray(d)) { [y, m, day] = d; }
  else { [y, m, day] = d.split('-').map(Number); }
  return new Date(y, m - 1, day).toLocaleDateString('sr-Latn-RS', { day: 'numeric', month: 'short' });
}

function formatPrice(price) {
  if (price === null || price === undefined) return 'Cena nepoznata';
  if (price === 0) return 'Besplatno';
  return price + ' din';
}

function getPriceClass(price) {
  if (price === null || price === undefined) return 'tba';
  if (price === 0) return 'free';
  return '';
}

/* ── SHARED EVENT ROW TEMPLATE ── */
function eventRowHTML(e) {
  return `
    <div class="event-row" onclick="window.location.href='event-details.html?id=${e.id}'">
      <div class="ev-date">
        <div class="ev-day">${getDay(e.eventDate)}</div>
        <div class="ev-mon">${getMonth(e.eventDate)}</div>
      </div>
      <div>
        <div class="ev-cat">${e.category?.name || '—'}</div>
        <div class="ev-title">${e.title}</div>
        <div class="ev-sub">
          <strong>${e.venue?.name || '—'}</strong>
          ${e.venue?.googleRating ? `<span style="color:var(--gold);font-size:0.75rem;font-weight:600;"> ⭐ ${e.venue.googleRating}</span>` : ''}
          · ${e.eventTime?.substring(0,5)}h
        </div>
      </div>
      <div class="ev-right">
        <span class="ev-price ${getPriceClass(e.price)}">${formatPrice(e.price)}</span>
        <span class="ev-arrow">›</span>
      </div>
    </div>
  `;
}

/* ── UPDATE EVENT COUNT ── */
function updateEventCount(count) {
  const el = document.getElementById('event-count');
  if (el) el.textContent = count + ' događaja';
}

/* ── LOAD ── */
async function loadVenuesCount() {
  try {
    const res = await fetch(`${API}/api/venues`);
    const venues = await res.json();
    const el = document.getElementById('stat-venues-hero');
    if (el) el.textContent = venues.length;
  } catch (err) { console.error(err); }
}

async function loadFeatured() {
  try {
    const res = await fetch(`${API}/api/events/featured`);
    const events = await res.json();
    renderFeatured(events);
  } catch (err) { console.error(err); }
}

async function loadEvents(categorySlug = null) {
  try {
    let url = `${API}/api/events`;
    if (categorySlug) {
      const catRes = await fetch(`${API}/api/categories`);
      const cats = await catRes.json();
      const cat = cats.find(c => c.slug === categorySlug);
      if (cat) url = `${API}/api/events/category/${cat.id}`;
    }
    const res = await fetch(url);
    const events = await res.json();
    renderEvents(events);
  } catch (err) { console.error(err); }
}

/* ── RENDER ISTAKNUTO ── */
function renderFeatured(events) {
  const countEl = document.getElementById('featured-count');
  events = events.filter(e => !isEventPast(e.eventDate));
  countEl.textContent = events.length + ' događaja';
  updateHeroStats(events.length, null);

  if (events.length === 0) {
    document.getElementById('card-main').innerHTML = '<div style="padding:2rem;color:rgba(255,255,255,0.3);text-align:center;">Nema istaknutih događaja</div>';
    document.getElementById('card-stack').innerHTML = '';
    return;
  }

  const big = events[0];
  document.getElementById('card-main').innerHTML = `
    ${big.imageUrl
      ? `<img class="card-img" src="${big.imageUrl.startsWith('http') ? big.imageUrl : API + big.imageUrl}" alt="${big.title}" />`
      : `<div class="card-img-placeholder"><img src="img/gitara-01.png" style="width:80px;height:80px;object-fit:contain;opacity:0.4;" /></div>`
    }
    <div class="card-body">
      <div class="card-cat">${big.category?.name || 'Događaj'}</div>
      <div class="card-title">${big.title}</div>
      <div class="card-meta">
        <span><img src="img/kalendar.png" style="width:16px;height:16px;object-fit:contain;vertical-align:middle;margin-right:4px;" />${formatDate(big.eventDate)}</span>
        <span><img src="img/sat.png" style="width:16px;height:16px;object-fit:contain;vertical-align:middle;margin-right:4px;" />${big.eventTime?.substring(0,5)}h</span>
        <span><img src="img/pin.png" style="width:16px;height:16px;object-fit:contain;vertical-align:middle;margin-right:4px;" />${big.venue?.name || '—'}${big.venue?.googleRating ? ` <span style="color:var(--gold);font-weight:700;">⭐ ${big.venue.googleRating}</span>` : ''}</span>
        <span>${formatPrice(big.price)}</span>
      </div>
    </div>
  `;
  document.getElementById('card-main').onclick = () => window.location.href = `event-details.html?id=${big.id}`;

  const smalls = events.slice(1, 3);
  document.getElementById('card-stack').innerHTML = smalls.length > 0
    ? smalls.map(e => `
        <div class="card-small" style="flex-direction:column;padding:0;overflow:hidden;flex:1;" onclick="window.location.href='event-details.html?id=${e.id}'">
          ${e.imageUrl
            ? `<img src="${e.imageUrl.startsWith('http') ? e.imageUrl : API + e.imageUrl}" style="width:100%;height:140px;object-fit:cover;display:block;" alt="${e.title}" />`
            : `<div style="width:100%;height:140px;background:linear-gradient(135deg,#2A1408,#6B2D12);display:flex;align-items:center;justify-content:center;font-size:2.5rem;">🎵</div>`
          }
          <div style="padding:0.75rem 1rem 0.85rem;text-align:left;">
            <div class="card-small-cat">${e.category?.name || '—'}</div>
            <div class="card-small-title" style="font-size:0.9rem;">${e.title}</div>
            <div class="card-small-meta">${formatDate(e.eventDate)} · ${e.eventTime?.substring(0,5)}h · ${e.venue?.name || '—'}</div>
          </div>
        </div>
      `).join('')
    : '';
}

/* ── RENDER LISTA ── */
let allEventsData = [];
let showing = 10;

function renderEvents(events) {
  allEventsData = events.filter(e => !isEventPast(e.eventDate));
  showing = 10;
  updateEventCount(allEventsData.length);
  updateHeroStats(null, allEventsData.length);
  populateVenueFilter();
  renderEventSlice();
}

function renderEventSlice() {
  const list = document.getElementById('events-list-inner') || document.getElementById('events-list');
  const slice = allEventsData.slice(0, showing);
  const btn = document.querySelector('.btn-more');

  if (allEventsData.length === 0) {
    list.innerHTML = '<p style="padding:2rem 0;color:var(--muted);text-align:center;">Nema događaja u ovoj kategoriji.</p>';
    if (btn) btn.style.display = 'none';
    return;
  }

  list.innerHTML = slice.map(e => eventRowHTML(e)).join('');

  if (!btn) return;
  if (showing >= allEventsData.length) {
    btn.style.display = 'none';
  } else {
    btn.style.display = 'inline-block';
    btn.textContent = `Prikaži više (${allEventsData.length - showing} preostalih) →`;
  }
}

function prikaziVise() {
  showing += allEventsData.length;
  renderEventSlice();
}

/* ── VENUE FILTER ── */
function populateVenueFilter() {
  const select = document.getElementById('venue-select');
  if (!select) return;

  const venues = [...new Set(
    allEventsData.map(e => e.venue?.name).filter(Boolean)
  )].sort();

  select.innerHTML = `<option value="">Izaberi mesto (sva mesta)</option>`;
  venues.forEach(v => {
    const opt = document.createElement('option');
    opt.value = v;
    opt.textContent = v;
    select.appendChild(opt);
  });
}

/* ── ACTIVE FILTERS STATE ── */
let activeDayValue = '';

function setDay(btn, val) {
  activeDayValue = val;
  document.querySelectorAll('.day-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  applyFilters();
}

function applyFilters() {
  const venueVal = document.getElementById('venue-select')?.value || '';
  const list = document.getElementById('events-list-inner') || document.getElementById('events-list');
  const btn = document.querySelector('.btn-more');

  if (activeDayValue === '' && venueVal === '') {
    updateEventCount(allEventsData.length);
    renderEventSlice();
    return;
  }

  let filtered = allEventsData;

  if (activeDayValue !== '') {
    const dayIndex = parseInt(activeDayValue);
    filtered = filtered.filter(e => {
      if (!e.eventDate) return false;
      let y, m, d;
      if (Array.isArray(e.eventDate)) { [y, m, d] = e.eventDate; }
      else { [y, m, d] = e.eventDate.split('-').map(Number); }
      return new Date(y, m - 1, d).getDay() === dayIndex;
    });
  }

  if (venueVal !== '') {
    filtered = filtered.filter(e => e.venue?.name === venueVal);
  }

  updateEventCount(filtered.length);

  if (filtered.length === 0) {
    list.innerHTML = '<p style="padding:2rem 0;color:var(--muted);text-align:center;">Nema događaja za izabrane filtere.</p>';
    if (btn) btn.style.display = 'none';
    return;
  }

  list.innerHTML = filtered.map(e => eventRowHTML(e)).join('');
  if (btn) btn.style.display = 'none';
}

/* ── KATEGORIJA FILTER ── */
let activeCategory = null;

function setCategory(btn) {
  activeDayValue = '';
  document.querySelectorAll('.day-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.day-btn')?.classList.add('active');
  const venueSelect = document.getElementById('venue-select');
  if (venueSelect) venueSelect.value = '';

  const cat = btn.dataset.cat;
  if (activeCategory === cat) {
    activeCategory = null;
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    loadEvents(null);
    return;
  }
  activeCategory = cat;
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  loadEvents(cat);
}

/* ── WAKE UP BACKEND ── */
setInterval(() => {
  fetch(`${API}/api/categories`).catch(() => {});
}, 840000);

function updateHeroStats(featured, total) {
  const sf = document.getElementById('stat-featured-hero');
  const se = document.getElementById('stat-events');
  if (sf && featured !== null) sf.textContent = featured;
  if (se && total !== null) se.textContent = total;
}

/* ── INIT ── */
loadFeatured();
loadVenuesCount();
loadEvents();

/* ── PARTNERS SCROLL ── */
(function() {
  const track = document.getElementById('partners-track');
  if (!track) return;
  const set1 = track.querySelector('.partners-set');
  if (!set1) return;

  let position = 0;
  let speed = window.innerWidth < 768 ? 0.4 : 0.9;

  function animate() {
    position -= speed;
    const setWidth = set1.offsetWidth + parseFloat(getComputedStyle(track).gap);
    if (Math.abs(position) >= setWidth) {
      position = 0;
    }
    track.style.transform = `translateX(${position}px)`;
    requestAnimationFrame(animate);
  }

  window.addEventListener('load', () => {
    animate();
  });
})();