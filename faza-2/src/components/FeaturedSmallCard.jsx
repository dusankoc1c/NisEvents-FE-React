import { Link } from 'react-router';
import { buildImageUrl } from '../api/api.js';
import { formatDateShort } from '../utils/dateUtils.js';
import { formatPrice, formatTime } from '../utils/eventDisplay.js';
import { TicketDate } from './TicketDate.jsx';

export const FeaturedSmallCard = ({ eventItem }) => {
  const imageUrl = buildImageUrl(eventItem.imageUrl);
  let categoryName = 'Događaj';
  let venueName = '—';
  let imageBox = null;

  if (eventItem.category) {
    categoryName = eventItem.category.name;
  }

  if (eventItem.venue) {
    venueName = eventItem.venue.name;
  }

  if (imageUrl !== '') {
    imageBox = <img className="ticket-image" src={imageUrl} alt={eventItem.title} />;
  } else {
    imageBox = (
      <div className="ticket-image ticket-placeholder">
        <img src="/img/gitara-01.png" alt="" />
      </div>
    );
  }

  return (
    <Link className="ticket ticket-small" to={'/events/' + eventItem.id}>
      {imageBox}
      <div className="ticket-cut"></div>
      <div className="ticket-body">
        <TicketDate eventDate={eventItem.eventDate} />
        <div className="ticket-info">
          <div className="ticket-category">{categoryName}</div>
          <div className="ticket-title">{eventItem.title}</div>
          <div className="ticket-details">
            <div className="ticket-price">{formatPrice(eventItem.price)}</div>
            <div className="ticket-when">
              <span className="ticket-when-date">{formatDateShort(eventItem.eventDate)} · </span>
              {formatTime(eventItem.eventTime)} · {venueName}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};