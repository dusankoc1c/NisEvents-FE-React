import { DAY_BUTTONS } from '../data/siteConfig.js';

export const UpcomingFilters = ({ activeDay, onDayChange, venueNames, activeVenue, onVenueChange }) => {
  const dayButtons = [];
  const venueOptions = [];

  for (let index = 0; index < DAY_BUTTONS.length; index++) {
    const dayButton = DAY_BUTTONS[index];
    let buttonClass = 'day-button';

    if (dayButton.value === activeDay) {
      buttonClass = 'day-button day-button-active';
    }

    dayButtons.push(
      <button key={dayButton.label} type="button" className={buttonClass} onClick={() => onDayChange(dayButton.value)}>
        {dayButton.label}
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