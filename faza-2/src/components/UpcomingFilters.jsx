import { FILTER_DAYS } from '../data/siteConfig.js';
import { getDayButtons } from '../utils/homeFilters.js';

export const UpcomingFilters = ({ activeDay, onDayChange, venueNames, activeVenue, onVenueChange }) => {
  const days = getDayButtons(FILTER_DAYS);
  const dayButtons = [];
  const venueOptions = [];

  for (let index = 0; index < days.length; index++) {
    const day = days[index];
    let buttonClass = 'day-button';

    if (day.value === activeDay) {
      buttonClass = 'day-button day-button-active';
    }

    dayButtons.push(
      <button key={day.label} type="button" className={buttonClass} onClick={() => onDayChange(day.value)}>
        <span>{day.label}</span>
        <strong>{day.dayNumber}</strong>
      </button>
    );
  }

  for (let index = 0; index < venueNames.length; index++) {
    venueOptions.push(
      <option key={venueNames[index]} value={venueNames[index]}>{venueNames[index]}</option>
    );
  }

  return (
    <div className="upcoming-filters">
      <div className="day-buttons">{dayButtons}</div>
      <select
        className="filter-select"
        value={activeVenue}
        onChange={(event) => onVenueChange(event.target.value)}
        aria-label="Izaberi mesto"
      >
        <option value="">Sva mesta</option>
        {venueOptions}
      </select>
    </div>
  );
};