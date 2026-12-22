import { FeaturedMainCard } from './FeaturedMainCard.jsx';
import { FeaturedSmallCard } from './FeaturedSmallCard.jsx';
import { Reveal } from './Reveal.jsx';
import { getEventWord } from '../utils/eventDisplay.js';

export const FeaturedSection = ({ statusMessage, events }) => {
  const smallCards = [];
  let content = null;
  let countText = '';

  if (statusMessage !== '') {
    content = <p className="home-message">{statusMessage}</p>;
  } else if (events.length === 0) {
    content = <p className="home-message">Nema istaknutih događaja.</p>;
  } else {
    for (let index = 1; index < events.length && index < 3; index++) {
      smallCards.push(<FeaturedSmallCard key={events[index].id} eventItem={events[index]} />);
    }

    const shownCount = smallCards.length + 1;
    countText = shownCount + ' ' + getEventWord(shownCount);

    content = (
      <Reveal>
        <div className="featured-grid">
          <FeaturedMainCard eventItem={events[0]} />
          <div className="featured-row">{smallCards}</div>
        </div>
      </Reveal>
    );
  }

  return (
    <section className="featured" aria-label="Istaknuti događaji u Nišu">
      <div className="home-section-head">
        <h2 className="home-section-title">
          <span>Istaknuto</span>
        </h2>
        <span className="home-section-count">{countText}</span>
      </div>
      {content}
    </section>
  );
};