import { createDate, isEventPast, formatDateShort } from './dateUtils.js';
import { EVENT_DURATION_HOURS } from '../data/siteConfig.js';



const WEEKDAY_LABELS = ['Ned', 'Pon', 'Uto', 'Sre', 'Čet', 'Pet', 'Sub'];


export function getUpcomingEvents(events) {
  const result = [];

  for (let index = 0; index < events.length; index++) {
    if (!isEventPast(events[index].eventDate)) {
      result.push(events[index]);
    }
  }

  return result;
}

export function filterByCategory(events, categoryId) {
  const result = [];

  if (categoryId === null) {
    return events;
  }

  for (let index = 0; index < events.length; index++) {
    const eventItem = events[index];

    if (eventItem.category && eventItem.category.id === categoryId) {
      result.push(eventItem);
    }
  }

  return result;
}

export function getVenueNames(events) {
  const names = [];

  for (let index = 0; index < events.length; index++) {
    const eventItem = events[index];

    if (eventItem.venue && !names.includes(eventItem.venue.name)) {
      names.push(eventItem.venue.name);
    }
  }

  names.sort();
  return names;
}

export function toDateKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return date.getFullYear() + '-' + month + '-' + day;
}


export function getCurrentDay(now) {
  const today = new Date(now);
  today.setHours(today.getHours() - 3);

  return today;
}

export function getDayButtons(numberOfDays) {
  const today = getCurrentDay(new Date());
  const buttons = [{ value: '', label: 'Sve', dayNumber: '' }];

  for (let index = 0; index < numberOfDays; index++) {
    // new Date sam prelazi u sledeći mesec ako dan "iskoči" (npr. 32. decembar je 1. januar)
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + index);
    let label = WEEKDAY_LABELS[date.getDay()];

    if (index === 0) {
      label = 'Danas';
    }

    buttons.push({ value: toDateKey(date), label: label, dayNumber: date.getDate() });
  }

  return buttons;
}

export function filterByDayAndVenue(events, dayValue, venueName) {
  const result = [];

  for (let index = 0; index < events.length; index++) {
    const eventItem = events[index];
    let isVisible = true;

    if (dayValue !== '' && toDateKey(createDate(eventItem.eventDate)) !== dayValue) {
      isVisible = false;
    }

    if (venueName !== '' && (!eventItem.venue || eventItem.venue.name !== venueName)) {
      isVisible = false;
    }

    if (isVisible) {
      result.push(eventItem);
    }
  }

  return result;
}


function getEventStart(eventItem) {
  const start = createDate(eventItem.eventDate);
  const timeParts = eventItem.eventTime.split(':');

  start.setHours(parseInt(timeParts[0], 10), parseInt(timeParts[1], 10), 0, 0);

  return start;
}


export function getNextEvents(events, now, limit) {
  const result = [];

  for (let index = 0; index < events.length; index++) {
    const eventItem = events[index];

    if (eventItem.eventDate && eventItem.eventTime) {
      const start = getEventStart(eventItem);
      const end = new Date(start);
      end.setHours(end.getHours() + EVENT_DURATION_HOURS);

      if (end > now) {
        result.push({ eventItem: eventItem, start: start, isLive: start <= now });
      }
    }
  }

  result.sort((first, second) => first.start - second.start);

  return result.slice(0, limit);
}

export function getDayLabel(eventDate, now) {
  const date = createDate(eventDate);

  if (toDateKey(date) === toDateKey(getCurrentDay(now))) {
    return 'Danas';
  }

  return WEEKDAY_LABELS[date.getDay()] + ' ' + formatDateShort(eventDate);
}