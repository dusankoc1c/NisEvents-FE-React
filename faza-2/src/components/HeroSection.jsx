import { NextEvents } from './NextEvents.jsx';
import { CountUp } from './CountUp.jsx';
import { getEventWord } from '../utils/eventDisplay.js';

const HeroStat = ({ value, label }) => {
  let content = value;

  if (typeof value === 'number') {
    content = <CountUp target={value} />;
  }

  return (
    <div className="hero-stat">
      <div className="hero-stat-value">{content}</div>
      <div className="hero-stat-label">{label}</div>
    </div>
  );
};

export const HeroSection = ({ eventCount, venueCount, categoryCount, events, statusMessage }) => {
  let eventLabel = 'događaja';

  if (typeof eventCount === 'number') {
    eventLabel = getEventWord(eventCount);
  }

  return (
    <section className="hero" aria-label="Dešavanja u Nišu">
      <div className="hero-inner">
        <h1 className="hero-title">
          Dešavanja
          <em>u Nišu</em>
        </h1>

        <p className="hero-text">
          Izlasci, živa muzika, koncerti, festivali i noćni život, sve što se dešava u Nišu na jednom mestu.
          Gde izaći u Nišu, šta raditi i kako isplanirati savršen izlazak.
        </p>

        <div className="hero-next">
          <NextEvents statusMessage={statusMessage} events={events} />
        </div>

        <a className="hero-button" href="#events-list">
          Pogledaj sve događaje ↓
        </a>

        <div className="hero-stats">
          <HeroStat value={eventCount} label={eventLabel} />
          <HeroStat value={venueCount} label="mesta" />
          <HeroStat value={categoryCount} label="kategorija" />
        </div>
      </div>
    </section>
  );
};