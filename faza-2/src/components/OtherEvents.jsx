import {FeaturedSmallCard} from './FeaturedSmallCard.jsx';
import {Reveal} from './Reveal.jsx';
import {getUpcomingEvents} from '../utils/homeFilters.js';

const OTHER_EVENTS_COUNT = 3;

export const OtherEvents = ({events, currentEventId}) => {
    const upcomingEvents = getUpcomingEvents(events);
    const cards = [];

    for (let index = 0; index< upcomingEvents.length && cards.length < OTHER_EVENTS_COUNT; index++){
        const eventItem = upcomingEvents[index];
        if(eventItem.id !== currentEventId){
            cards.push(<FeaturedSmallCard key = {eventItem.id} eventItem = {eventItem}/>);
        }
    }

    if(cards.length === 0){
        return null;
    }

    return (
        <section className='details-others'>
            <h2 className='home-section-title details-others-title'>
                Drugi <span>događaji</span>
            </h2>
            <Reveal>
                <div className='other-row'>{cards}</div>
            </Reveal>
        </section>
    );
};