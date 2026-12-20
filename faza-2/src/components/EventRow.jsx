import {formatDate, isEventPast} from '../utils/dateUtils.js';

export const EventRow = ({ eventItem, onEdit, onDelete }) => {
  const past = isEventPast(eventItem.eventDate);
    let rowClass = 'event-row';
    let categoryName = '-';
    let venueName = '-';
    let timeText = '-';
    let statusBadge = null;
    let ratingBox = null;

    if (eventItem.venue && eventItem.venue.googleRating !== null && eventItem.venue.googleRating !== undefined) {
      ratingBox = <div className="event-rating">★ {eventItem.venue.googleRating}</div>;
    }

    if(past) {
        rowClass = ' event-row event-row-past';
    }

    if (eventItem.category) {
    categoryName = eventItem.category.name;
  }

  if (eventItem.venue) {
    venueName = eventItem.venue.name;
  }

  if (eventItem.eventTime) {
    timeText = eventItem.eventTime.substring(0, 5) + 'h';
  }

  if (past) {
    statusBadge = <span className="badge badge-past">Prošlo</span>;
  } else if (eventItem.featured) {
    statusBadge = <span className="badge badge-featured">Istaknuto</span>;
  } else {
    statusBadge = <span className="badge badge-regular">Redovan</span>;
  }

  return (
    <tr className={rowClass}>
      <td>
        <div className="event-title">{eventItem.title}</div>
        <div className="event-category">{categoryName}</div>
      </td>
      <td>
        <div>{formatDate(eventItem.eventDate)}</div>
        <div className="event-time">{timeText}</div>
      </td>
      <td className="col-venue">
        <div>{venueName}</div>
        {ratingBox}
      </td>
      <td className="col-status">{statusBadge}</td>
      <td>
        <div className="row-actions">
          <button type="button" className="button-small button-edit" onClick={() => onEdit(eventItem.id)}>
            Uredi
          </button>
          <button type="button" className="button-small button-delete" onClick={() => onDelete(eventItem.id)}>
            Obriši
          </button>
        </div>
      </td>
    </tr>
  )
}