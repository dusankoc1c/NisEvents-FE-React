import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { EventFlyer } from '../components/EventFlyer.jsx';
import { EventTicket } from '../components/EventTicket.jsx';
import { EventActions } from '../components/EventActions.jsx';
import { OtherEvents } from '../components/OtherEvents.jsx';
import { getPublicEvent, getPublicEvents } from '../api/publicApi.js';
import { isEventPast } from '../utils/dateUtils.js';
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
            }catch(error){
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

  useEffect(() => {
    const previousTitle = document.title;

    if (eventItem !== null) {
      document.title = eventItem.title + ' — NišEvents';
    }

    return () => {
      document.title = previousTitle;
    };
  }, [eventItem]);

  if (isLoading) {
    return <p className="home-message details-message">Učitavanje...</p>;
  }

  if (errorMessage !== '') {
    return <p className="home-message details-message">{errorMessage}</p>;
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

  return (
    <article className="details" key={eventItem.id}>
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
