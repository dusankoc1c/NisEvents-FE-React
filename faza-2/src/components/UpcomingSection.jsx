import { UpcomingFilters } from './UpcomingFilters.jsx';
import { UpcomingItem } from './UpcomingItem.jsx';
import { Reveal } from './Reveal.jsx';
import { getEventWord } from '../utils/eventDisplay.js';

export const UpcomingSection = ({
  statusMessage,
  events,
  totalCount,
  remainingCount,
  activeDay,
  onDayChange,
  venueNames,
  activeVenue,
  onVenueChange,
  onShowAll
}) => {
  const rows = [];
  let listContent = null;
  let loadMoreButton = null;
  let countText = '';

  for (let index = 0; index < events.length; index++) {
    rows.push(
      <Reveal key={events[index].id} delay={(index % 4) * 70}>
        <UpcomingItem eventItem={events[index]} />
      </Reveal>
    );
  }

  if (statusMessage !== '') {
    listContent = <p className="home-message">{statusMessage}</p>;
  } else if (events.length === 0) {
    listContent = <p className="home-message">Nema događaja za izabrane filtere.</p>;
  } else {
    listContent = <div className="upcoming-list">{rows}</div>;
  }

  if (statusMessage === '') {
    countText = totalCount + ' ' + getEventWord(totalCount);
  }

  if (statusMessage === '' && remainingCount > 0) {
    loadMoreButton = (
      <div className="load-more">
        <button type="button" className="load-more-button" onClick={onShowAll}>
          Prikaži više ({remainingCount} preostalih)
        </button>
      </div>
    );
  }

  return (
    <section className="upcoming" id="events-list" aria-label="Nadolazeći događaji u Nišu">
      <div className="home-section-head">
        <h2 className="home-section-title">
          Nadolazeći <span>događaji</span>
        </h2>
        <span className="home-section-count">{countText}</span>
      </div>

      <div className="upcoming-inner">
        <UpcomingFilters
          activeDay={activeDay}
          onDayChange={onDayChange}
          venueNames={venueNames}
          activeVenue={activeVenue}
          onVenueChange={onVenueChange}
        />

        {listContent}
        {loadMoreButton}
      </div>
    </section>
  );
};