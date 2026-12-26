
export function createDate(dateValue) {
  let year;
  let month;
  let day;

  if (Array.isArray(dateValue)) {
    [year, month, day] = dateValue;
  } else {
    [year, month, day] = dateValue.split('-').map(Number);
  }

  return new Date(year, month - 1, day);
}

export function isEventPast(dateValue) {
  if (!dateValue) {
    return false;
  }

  const now = new Date();
  const cutoff = new Date();
  const eventDate = createDate(dateValue);

  if (now.getHours() < 3) {
    cutoff.setDate(cutoff.getDate() - 1);
  }
  cutoff.setHours(0, 0, 0, 0);

  return eventDate < cutoff;
}

export function formatDate(dateValue) {
  if (!dateValue) {
    return '—';
  }

  const date = createDate(dateValue);
  return date.toLocaleDateString('sr-Latn-RS', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function toDateInputValue(dateValue) {
  if (!dateValue) {
    return '';
  }

  const date = createDate(dateValue);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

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