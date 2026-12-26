// Netlify Function: /sitemap.xml (preko redirecta u public/_redirects).
// Generiše sitemap uživo iz javnog API-ja, pa je uvek ažuran - za razliku
// od starog, zamrznutog sitemap.xml fajla. Uključuje i svaki događaj
// pojedinačno, što stari sajt nije radio.
const API_URL = process.env.API_URL || 'https://nisevent-backend-production.up.railway.app';
const SITE_URL = 'https://nisevents.com';

function toIsoDate(eventDate) {
  if (!eventDate) {
    return null;
  }

  if (Array.isArray(eventDate)) {
    const [year, month, day] = eventDate;
    return year + '-' + String(month).padStart(2, '0') + '-' + String(day).padStart(2, '0');
  }

  return String(eventDate).slice(0, 10);
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function urlEntry(loc, lastmod, changefreq, priority) {
  return (
    '  <url>\n' +
    '    <loc>' + escapeXml(loc) + '</loc>\n' +
    (lastmod ? '    <lastmod>' + lastmod + '</lastmod>\n' : '') +
    '    <changefreq>' + changefreq + '</changefreq>\n' +
    '    <priority>' + priority + '</priority>\n' +
    '  </url>\n'
  );
}

export default async () => {
  const today = new Date().toISOString().slice(0, 10);
  let events = [];

  try {
    const response = await fetch(API_URL + '/api/events');
    if (response.ok) {
      events = await response.json();
    }
  } catch {
    events = [];
  }

  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  xml += urlEntry(SITE_URL + '/', today, 'daily', '1.0');
  xml += urlEntry(SITE_URL + '/about', today, 'monthly', '0.6');

  for (const event of events) {
    if (!event || !event.id) {
      continue;
    }
    const lastmod = toIsoDate(event.eventDate) || today;
    xml += urlEntry(SITE_URL + '/events/' + event.id, lastmod, 'weekly', '0.8');
  }

  xml += '</urlset>\n';

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=UTF-8',
      'Cache-Control': 'public, max-age=1800'
    }
  });
};
