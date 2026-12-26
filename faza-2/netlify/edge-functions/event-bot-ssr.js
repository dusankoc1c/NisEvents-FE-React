// Netlify Edge Function za /events/:id
//
// Pravim korisnicima prolazi kroz nepromenjeno (normalna React SPA).
// Poznatim botovima (Googlebot, Bingbot, facebookexternalhit, Twitterbot,
// WhatsApp, Viber, Slack, Telegram...) servira pravi, sveže generisan HTML
// sa tačnim meta/OG/JSON-LD podacima za TAJ konkretan događaj — fetch-uje
// se uživo iz javnog API-ja u trenutku zahteva, pa nikad nije zastareo i
// ne traži rebuild kad se doda novi događaj.
const API_URL = Deno.env.get('API_URL') || 'https://nisevent-backend-production.up.railway.app';
const SITE_URL = 'https://nisevents.com';

const BOT_USER_AGENT_PATTERN = new RegExp(
  [
    'googlebot', 'bingbot', 'yandex', 'duckduckbot', 'baiduspider', 'applebot',
    'facebookexternalhit', 'facebookcatalog', 'twitterbot', 'slackbot',
    'telegrambot', 'whatsapp', 'linkedinbot', 'pinterest', 'discordbot',
    'redditbot', 'viber', 'skypeuripreview', 'vkshare', 'embedly',
    'quora link preview', 'outbrain', 'flipboard', 'tumblr', 'bitlybot',
    'w3c_validator', 'developers\\.google\\.com'
  ].join('|'),
  'i'
);

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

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

function isEventPast(isoDate) {
  if (!isoDate) {
    return false;
  }
  return new Date(isoDate) < new Date(new Date().toDateString());
}

function renderHtml(event, eventId) {
  const title = escapeHtml(event.title || 'Događaj');
  const categoryName = escapeHtml(event.category && event.category.name ? event.category.name : 'Događaj');
  const venueName = event.venue && event.venue.name ? escapeHtml(event.venue.name) : 'Niš';
  const isoDate = toIsoDate(event.eventDate);
  const rawDescription = event.description ? String(event.description).slice(0, 160) : categoryName + ' u Nišu: ' + title;
  const description = escapeHtml(rawDescription);
  const image = event.imageUrl ? escapeHtml(event.imageUrl) : SITE_URL + '/nis-hero.jpg';
  const canonicalUrl = SITE_URL + '/events/' + eventId;
  const fullTitle = title + ' — ' + categoryName + ' u Nišu | NišEvents';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    startDate: isoDate || undefined,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: isEventPast(isoDate) ? 'https://schema.org/EventMovedOnline' : 'https://schema.org/EventScheduled',
    image: event.imageUrl ? [event.imageUrl] : undefined,
    description: rawDescription,
    location: {
      '@type': 'Place',
      name: event.venue && event.venue.name ? event.venue.name : 'Niš',
      address: { '@type': 'PostalAddress', addressLocality: 'Niš', addressCountry: 'RS' }
    }
  };

  return '<!doctype html>\n' +
    '<html lang="sr-Latn">\n' +
    '<head>\n' +
    '<meta charset="UTF-8" />\n' +
    '<title>' + fullTitle + '</title>\n' +
    '<meta name="description" content="' + description + '" />\n' +
    '<meta name="robots" content="index, follow" />\n' +
    '<link rel="canonical" href="' + canonicalUrl + '" />\n' +
    '<meta property="og:type" content="article" />\n' +
    '<meta property="og:title" content="' + fullTitle + '" />\n' +
    '<meta property="og:description" content="' + description + '" />\n' +
    '<meta property="og:url" content="' + canonicalUrl + '" />\n' +
    '<meta property="og:site_name" content="NišEvents" />\n' +
    '<meta property="og:locale" content="sr_RS" />\n' +
    '<meta property="og:image" content="' + image + '" />\n' +
    '<meta name="twitter:card" content="summary_large_image" />\n' +
    '<meta name="twitter:title" content="' + fullTitle + '" />\n' +
    '<meta name="twitter:description" content="' + description + '" />\n' +
    '<meta name="twitter:image" content="' + image + '" />\n' +
    '<script type="application/ld+json">' + JSON.stringify(jsonLd) + '</script>\n' +
    '</head>\n' +
    '<body>\n' +
    '<h1>' + title + '</h1>\n' +
    '<p>' + categoryName + ' u Nišu, ' + venueName + (isoDate ? ', ' + isoDate : '') + '</p>\n' +
    '<p>' + description + '</p>\n' +
    '<a href="' + canonicalUrl + '">Detalji i karte</a>\n' +
    '</body>\n' +
    '</html>\n';
}

export default async (request, context) => {
  const userAgent = request.headers.get('user-agent') || '';

  if (!BOT_USER_AGENT_PATTERN.test(userAgent)) {
    return context.next();
  }

  const url = new URL(request.url);
  const match = url.pathname.match(/^\/events\/([^/]+)\/?$/);
  if (!match) {
    return context.next();
  }
  const eventId = match[1];

  try {
    const response = await fetch(API_URL + '/api/events/' + encodeURIComponent(eventId));
    if (!response.ok) {
      return context.next();
    }
    const event = await response.json();
    const html = renderHtml(event, eventId);

    return new Response(html, {
      status: 200,
      headers: { 'content-type': 'text/html; charset=UTF-8' }
    });
  } catch {
    return context.next();
  }
};

export const config = { path: '/events/*' };
