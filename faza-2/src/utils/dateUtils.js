
export function createDate(dateValue) {
  let year = 0;
  let month = 0;
  let day = 0;
  let parts = [];

  if (Array.isArray(dateValue)) {
    year = dateValue[0];
    month = dateValue[1];
    day = dateValue[2];
  } else {
    parts = dateValue.split('-').map(Number);
    year = parts[0];
    month = parts[1];
    day = parts[2];
  }

  return new Date(year, month - 1, day);
}

export function isEventPast(dateValue) {
  let eventDate = null;
  const now = new Date();
  const cutoff = new Date();

  if (!dateValue) {
    return false;
  }

  eventDate = createDate(dateValue);

  if (now.getHours() < 3) {
    cutoff.setDate(cutoff.getDate() - 1);
  }
  cutoff.setHours(0, 0, 0, 0);

  return eventDate < cutoff;
}

export function formatDate(dateValue) {
  let date = null;

  if (!dateValue) {
    return '—';
  }

  date = createDate(dateValue);
  return date.toLocaleDateString('sr-Latn-RS', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function toDateInputValue(dateValue) {
  let date = null;
  let year = 0;
  let month = '';
  let day = '';

  if (!dateValue) {
    return '';
  }

  date = createDate(dateValue);
  year = date.getFullYear();
  month = String(date.getMonth() + 1).padStart(2, '0');
  day = String(date.getDate()).padStart(2, '0');

  return year + '-' + month + '-' + day;
}

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'Maj', 'Jun', 'Jul', 'Avg', 'Sep', 'Okt', 'Nov', 'Dec'];

export function getDayOfMonth(dateValue) {
  if (!dateValue) {
    return '—';
  }

  return createDate(dateValue).getDate();
}

export function getMonthLabel(dateValue) {
  if (!dateValue) {
    return '';
  }

  return MONTH_LABELS[createDate(dateValue).getMonth()];
}

export function getWeekdayNumber(dateValue) {
  if (!dateValue) {
    return -1;
  }

  return createDate(dateValue).getDay();
}

export function formatDateShort(dateValue) {
  if (!dateValue) {
    return '—';
  }

  return createDate(dateValue).toLocaleDateString('sr-Latn-RS', { day: 'numeric', month: 'short' });
}