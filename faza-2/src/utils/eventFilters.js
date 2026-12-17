export function filterEvents(events, activeFilter, searchText) {
  const query = searchText.toLowerCase().trim();
  const result = [];

  for (let index = 0; index < events.length; index++) {
    const eventItem = events[index];
    let isVisible = true;
    let title = '';
    let venueName = '';
    let categoryName = '';
    let matchesSearch = false;

    if (activeFilter === 'featured' && !eventItem.featured) {
      isVisible = false;
    }

    if (isVisible && query !== '') {
      title = eventItem.title.toLowerCase();
      if (eventItem.venue) {
        venueName = eventItem.venue.name.toLowerCase();
      }
      if (eventItem.category) {
        categoryName = eventItem.category.name.toLowerCase();
      }

      matchesSearch = title.includes(query) || venueName.includes(query) || categoryName.includes(query);
      if (!matchesSearch) {
        isVisible = false;
      }
    }

    if (isVisible) {
      result.push(eventItem);
    }
  }

  return result;
}

export function countFeatured(events) {
  let count = 0;

  for (let index = 0; index < events.length; index++) {
    if (events[index].featured) {
      count = count + 1;
    }
  }

  return count;
}