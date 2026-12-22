import { Link } from 'react-router';
import { formatPrice } from '../utils/eventDisplay.js';
import { getDayLabel } from '../utils/homeFilters.js';

// sledece u gradu kompoenenta j
export const NextEventRow = ({ eventItem, isLive, now }) => {
  const details = [getDayLabel(eventItem.eventDate, now)];
  let liveBadge = null;

  if (eventItem.venue) {
    details.push(eventItem.venue.name);
  }

  if (eventItem.price !== null && eventItem.price !== undefined) {
    details.push(formatPrice(eventItem.price));
  }

  if (isLive) {
    liveBadge = <span className="next-row-live">SADA</span>;
  }

  return (
    <Link className="next-row" to={'/events/' + eventItem.id}>
      <span className="next-row-time">{eventItem.eventTime.substring(0, 5)}</span>
      <span className="next-row-body">
        <span className="next-row-head">
          <span className="next-row-title">{eventItem.title}</span>
          {liveBadge}
        </span>
        <span className="next-row-details">{details.join(' · ')}</span>
      </span>
    </Link>
  );
};