import { getDayOfMonth, getMonthLabel } from '../utils/dateUtils.js';

export const TicketDate = ({ eventDate }) => {
  return (
    <div className="ticket-date">
      <div className="ticket-date-day">{getDayOfMonth(eventDate)}</div>
      <div className="ticket-date-month">{getMonthLabel(eventDate)}</div>
    </div>
  );
};