export function createEmptyVenueForm() {
  return {
    name: '',
    address: '',
    mapsUrl: '',
    googleRating: ''
  };
}

export function createFormFromVenue(venue) {
  const form = createEmptyVenueForm();

  form.name = venue.name || '';
  form.address = venue.address || '';
  form.mapsUrl = venue.mapsUrl || '';

  if (venue.googleRating !== null && venue.googleRating !== undefined) {
    form.googleRating = String(venue.googleRating);
  }

  return form;
}

export function validateVenueForm(form) {
  let rating = 0;

  if (form.name.trim() === '') {
    return 'Naziv mesta je obavezan.';
  }

  if (form.googleRating !== '') {
    rating = parseFloat(form.googleRating);

    if (isNaN(rating) || rating < 0 || rating > 5) {
      return 'Ocena mora biti broj između 0 i 5.';
    }
  }

  return '';
}

export function buildVenuePayload(form) {
  let address = null;
  let mapsUrl = null;
  let googleRating = null;

  if (form.address.trim() !== '') {
    address = form.address.trim();
  }

  if (form.mapsUrl.trim() !== '') {
    mapsUrl = form.mapsUrl.trim();
  }

  if (form.googleRating !== '') {
    googleRating = parseFloat(form.googleRating);
  }

  return {
    name: form.name.trim(),
    address: address,
    mapsUrl: mapsUrl,
    googleRating: googleRating
  };
}