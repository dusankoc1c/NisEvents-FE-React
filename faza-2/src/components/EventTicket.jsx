import { EventInfoRow } from './EventInfoRow.jsx';
import {
  formatLongDate,
  getYearText,
  formatTime,
  formatPrice,
  getPriceClass,
  formatRating
} from '../utils/eventDisplay.js';


export const EventTicket = ({ eventItem }) => {
  const ratingText = formatRating(eventItem.venue);
  const extraPriceClass = getPriceClass(eventItem.price);
  const venueDetails = [];
  let priceClass = 'details-price';
  let venueName = '—';
  let timeText = formatTime(eventItem.eventTime);
  let ratingBox = null;

  if (extraPriceClass !== '') {
    priceClass = 'details-price ' + extraPriceClass;
  }

  if (timeText === '') {
    timeText = '—';
  }

  if (eventItem.venue) {
    venueName = eventItem.venue.name;

    if (eventItem.venue.address) {
      venueDetails.push(eventItem.venue.address);
    }
  }

  if (ratingText !== '') {
    ratingBox = <span className="details-rating">{ratingText}</span>;
    venueDetails.push('Google ocena');
  }

  return (
    <div className="details-ticket">
      <div className="details-rows">
        <EventInfoRow
          icon="/img/kalendar.png"
          title={formatLongDate(eventItem.eventDate)}
          detail={getYearText(eventItem.eventDate)}
        />
        <EventInfoRow icon="/img/sat.png" title={timeText} detail="Početak" />
        <EventInfoRow icon="/img/pin.png" title={venueName} detail={venueDetails.join(' · ')}>
          {ratingBox}
        </EventInfoRow>
      </div>

      <div className="details-cut"></div>

      <div className="details-price-row">
        <span className="details-price-label">Cena ulaznice</span>
        <strong className={priceClass}>{formatPrice(eventItem.price)}</strong>
      </div>
    </div>
  );
};