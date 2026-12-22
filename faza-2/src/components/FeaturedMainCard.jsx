import { Link } from 'react-router';
import { buildImageUrl } from '../api/api.js';
import { formatDateShort } from '../utils/dateUtils.js';
import { formatPrice, formatTime, formatRating } from '../utils/eventDisplay.js';
import { TicketDate } from './TicketDate.jsx';

export const FeaturedMainCard = ({ eventItem }) => {
  const imageUrl = buildImageUrl(eventItem.imageUrl);
  const ratingText = formatRating(eventItem.venue);
  let categoryName = 'Događaj';
  let venueName = '—';
  let imageBox = null;
  let ratingBox = null;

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

  if (ratingText !== '') {
    ratingBox = <span className="ticket-rating">{ratingText}</span>;
  }

  return (
    <Link className="ticket ticket-main" to={'/events/' + eventItem.id}>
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
              <div>
                <span className="ticket-when-date">{formatDateShort(eventItem.eventDate)} · </span>
                {formatTime(eventItem.eventTime)}
              </div>
              <div>
                {venueName} {ratingBox}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};