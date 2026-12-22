import { Link } from 'react-router';
import { buildImageUrl } from '../api/api.js';
import { getDayOfMonth, getMonthLabel } from '../utils/dateUtils.js';
import { formatPrice, getPriceClass, formatTime, formatRating } from '../utils/eventDisplay.js';

export const UpcomingItem = ({ eventItem }) => {
  const ratingText = formatRating(eventItem.venue);
  const extraPriceClass = getPriceClass(eventItem.price);
  const imageUrl = buildImageUrl(eventItem.imageUrl);
  let priceClass = 'upcoming-item-price';
  let categoryName = '—';
  let venueName = '—';
  let ratingBox = null;
  let imageBox = null;

  if (extraPriceClass !== '') {
    priceClass = 'upcoming-item-price ' + extraPriceClass;
  }

  if (eventItem.category) {
    categoryName = eventItem.category.name;
  }

  if (eventItem.venue) {
    venueName = eventItem.venue.name;
  }

  if (ratingText !== '') {
    ratingBox = <span className="upcoming-item-rating"> {ratingText}</span>;
  }

  if (imageUrl !== '') {
    imageBox = <img className="upcoming-item-image" src={imageUrl} alt="" loading="lazy" />;
  } else {
    imageBox = <div className="upcoming-item-image"></div>;
  }

  return (
    <Link className="upcoming-item" to={'/events/' + eventItem.id}>
      <div className="upcoming-item-date">
        <div className="upcoming-item-day">{getDayOfMonth(eventItem.eventDate)}</div>
        <div className="upcoming-item-month">{getMonthLabel(eventItem.eventDate)}</div>
      </div>

      <div className="upcoming-item-category">{categoryName}</div>
      <div className="upcoming-item-title">{eventItem.title}</div>

      <div className="upcoming-item-meta">
        <span>
          {venueName}
          {ratingBox}
        </span>
        <span className="upcoming-item-time">{formatTime(eventItem.eventTime)}</span>
      </div>

      <span className={priceClass}>{formatPrice(eventItem.price)}</span>
      {imageBox}
    </Link>
  );
};