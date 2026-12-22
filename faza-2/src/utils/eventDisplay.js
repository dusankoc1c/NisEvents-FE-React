export function formatPrice(price) {
  if (price === null || price === undefined) {
    return 'Cena nepoznata';
  }

  if (price === 0) {
    return 'Besplatno';
  }

  return price + ' din';
}


export function getPriceClass(price) {
  if (price === null || price === undefined) {
    return 'price-unknown';
  }

  if (price === 0) {
    return 'price-free';
  }

  return '';
}

export function formatTime(timeValue) {
  if (!timeValue) {
    return '';
  }

  return timeValue.substring(0, 5) + 'h';
}


export function formatRating(venue) {
  if (!venue || venue.googleRating === null || venue.googleRating === undefined) {
    return '';
  }

  return '★ ' + Number(venue.googleRating).toFixed(1);
}

export function getEventWord(count) {
  if (count % 10 === 1 && count % 100 !== 11) {
    return 'događaj';
  }

  return 'događaja';
}