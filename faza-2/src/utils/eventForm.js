import { toDateInputValue } from './dateUtils.js';


export function createEmptyForm() {
  return {
    title: '',
    description: '',
    eventDate: '',
    eventTime: '',
    categoryId: '',
    venueId: '',
    priceType: 'known',
    price: '',
    isFeatured: false
  };
}

// kod update
export function createFormFromEvent(eventData) {
  const form = createEmptyForm();

  form.title = eventData.title || '';
  form.description = eventData.description || '';
  form.eventDate = toDateInputValue(eventData.eventDate);

  if (eventData.eventTime) {
    form.eventTime = eventData.eventTime.substring(0, 5);
  }

  if (eventData.category) {
    form.categoryId = String(eventData.category.id);
  }

  if (eventData.venue) {
    form.venueId = String(eventData.venue.id);
  }

  if (eventData.price === null || eventData.price === undefined) {
    form.priceType = 'unknown';
  } else if (eventData.price === 0) {
    form.priceType = 'free';
  } else {
    form.priceType = 'known';
    form.price = String(eventData.price);
  }

  if (eventData.featured) {
    form.isFeatured = true;
  }

  return form;
}


export function validateForm(form) {
  if (
    form.title.trim() === '' ||
    form.eventDate === '' ||
    form.eventTime === '' ||
    form.categoryId === '' ||
    form.venueId === ''
  ) {
    return 'Popuni sva obavezna polja (*).';
  }

  if (form.priceType === 'known' && form.price === '') {
    return 'Unesi cenu ili izaberi drugu opciju za cenu.';
  }

  return '';
}

// JSONIFY za podaci iz forme, za slanje na server
export function buildEventPayload(form) {
  let price = null;
  let description = null;

  if (form.priceType === 'known') {
    price = parseFloat(form.price);
  } else if (form.priceType === 'free') {
    price = 0;
  }

  if (form.description.trim() !== '') {
    description = form.description.trim();
  }

  return {
    title: form.title.trim(),
    description: description,
    eventDate: form.eventDate,
    eventTime: form.eventTime + ':00',
    price: price,
    isFeatured: form.isFeatured,
    venue: { id: parseInt(form.venueId, 10) },
    category: { id: parseInt(form.categoryId, 10) }
  };
}