import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { SeoHead } from '../components/SeoHead.jsx';
import { EventFlyer } from '../components/EventFlyer.jsx';
import { EventTicket } from '../components/EventTicket.jsx';
import { EventActions } from '../components/EventActions.jsx';
import { OtherEvents } from '../components/OtherEvents.jsx';
import { getPublicEvent, getPublicEvents } from '../api/publicApi.js';
import { isEventPast, toDateInputValue } from '../utils/dateUtils.js';
import '../styles/home.css';
import '../styles/event-details.css';

export const EventDetailsPage = () => {

    const { eventId } = useParams();
    const [eventItem, setEventItem] = useState(null);
    const [allEvents, setAllEvents] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        let isCancelled = false;

        async function loadData() {
            setIsLoading(true);
            setErrorMessage('');

            try{
                const results = await Promise.all([getPublicEvent(eventId), getPublicEvents()]);
                if(!isCancelled){
                    setEventItem(results[0]);
                    setAllEvents(results[1]);
                }
            }catch{
                if (!isCancelled) {
                setErrorMessage('Događaj nije pronađen ili je došlo do greške.');
                }
            }finally{
                if (!isCancelled) {
                setIsLoading(false);
                }
            }
        }

        window.scrollTo({ top: 0, behavior: 'instant' });
    loadData();

    return () => {
      isCancelled = true;
    };
  }, [eventId]);

  if (isLoading) {
    return <p className="home-message details-message">Učitavanje...</p>;
  }

  if (errorMessage !== '') {
    return (
      <>
        <SeoHead
          title="Događaj nije pronađen | NišEvents"
          description="Traženi događaj ne postoji ili je uklonjen."
          path={'/events/' + eventId}
          noindex={true}
        />
        <p className="home-message details-message">{errorMessage}</p>
      </>
    );
  }

  let categoryName = 'Događaj';
  let mapsUrl = '';
  let pastNotice = null;
  let aboutBox = null;

  if (eventItem.category) {
    categoryName = eventItem.category.name;
  }

  if (eventItem.venue && eventItem.venue.mapsUrl) {
    mapsUrl = eventItem.venue.mapsUrl;
  }

  if (isEventPast(eventItem.eventDate)) {
    pastNotice = <div className="details-past">Ovaj događaj je završen</div>;
  }

  if (eventItem.description) {
    aboutBox = (
      <div className="details-about">
        <h2 className="details-about-title">
          O <span>događaju</span>
        </h2>
        <p className="details-description">{eventItem.description}</p>
      </div>
    );
  }

  const eventDescription = eventItem.description
    ? eventItem.description.slice(0, 160)
    : categoryName + ' u Nišu: ' + eventItem.title;
  const venueName = eventItem.venue && eventItem.venue.name ? eventItem.venue.name : undefined;
  const isoDate = toDateInputValue(eventItem.eventDate) || undefined;

  const eventJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: eventItem.title,
    startDate: isoDate,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: isEventPast(eventItem.eventDate)
      ? 'https://schema.org/EventMovedOnline'
      : 'https://schema.org/EventScheduled',
    image: eventItem.imageUrl ? [eventItem.imageUrl] : undefined,
    description: eventDescription,
    location: {
      '@type': 'Place',
      name: venueName || 'Niš',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Niš',
        addressCountry: 'RS'
      }
    }
  };

  return (
    <article className="details" key={eventItem.id}>
      <SeoHead
        title={eventItem.title + ' — ' + categoryName + ' u Nišu | NišEvents'}
        description={eventDescription}
        path={'/events/' + eventItem.id}
        image={eventItem.imageUrl || undefined}
        type="article"
        jsonLd={[eventJsonLd]}
      />

      <div className="details-main">
        <EventFlyer imageUrl={eventItem.imageUrl} title={eventItem.title} />

        <div className="details-sheet">
          <div className="details-info">
            <div>
              <div className="details-category">{categoryName}</div>
              <h1 className="details-title">{eventItem.title}</h1>
              {pastNotice}
            </div>

            <EventTicket eventItem={eventItem} />
            <EventActions title={eventItem.title} mapsUrl={mapsUrl} />
          </div>

          {aboutBox}
        </div>
      </div>

      <OtherEvents events={allEvents} currentEventId={eventItem.id} />
    </article>
  );
};
