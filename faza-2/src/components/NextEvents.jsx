import { useEffect, useState } from 'react';
import { NextEventRow } from './NextEventRow.jsx';
import { getNextEvents } from '../utils/homeFilters.js';
import { NEXT_EVENTS_COUNT } from '../data/siteConfig.js';

// okvir sledece u gradui
export const NextEvents = ({ statusMessage, events }) => {
  const [now, setNow] = useState(new Date());
  const rows = [];
  let content = null;

  useEffect(() => {
    const intervalId = setInterval(() => {
      setNow(new Date());
    }, 60000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  const nextEvents = getNextEvents(events, now, NEXT_EVENTS_COUNT);

  for (let index = 0; index < nextEvents.length; index++) {
    const item = nextEvents[index];

    rows.push(
      <NextEventRow key={item.eventItem.id} eventItem={item.eventItem} isLive={item.isLive} now={now} />
    );
  }

  if (statusMessage !== '') {
    content = <p className="next-message">{statusMessage}</p>;
  } else if (rows.length === 0) {
    content = <p className="next-message">Trenutno nema najavljenih događaja.</p>;
  } else {
    content = <div className="next-list">{rows}</div>;
  }

  return (
    <div className="next-events">
      <div className="next-head">
        <span className="next-dot"></span>
        Sledeće u gradu
      </div>
      {content}
    </div>
  );
};