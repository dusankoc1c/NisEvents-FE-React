import { useEffect, useState } from 'react';
import { Link } from 'react-router';

// Koliko je ostalo do datuma. Vraća null kad je datum prošao.
function calculateTimeLeft(targetDate) {
  const difference = new Date(targetDate) - new Date();

  if (difference <= 0) {
    return null;
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((difference % (1000 * 60)) / 1000)
  };
}

function twoDigits(value) {
  return String(value).padStart(2, '0');
}

const CountdownUnit = ({ value, label }) => {
  return (
    <div className="countdown-unit">
      <div className="countdown-value">{twoDigits(value)}</div>
      <div className="countdown-unit-label">{label}</div>
    </div>
  );
};

export const CountdownSection = ({ eventInfo }) => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(eventInfo.date));

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTimeLeft(calculateTimeLeft(eventInfo.date));
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [eventInfo.date]);

  if (timeLeft === null) {
    return null;
  }

  let linkButton = null;
  if (eventInfo.link !== '') {
    linkButton = (
      <Link className="countdown-button" to={eventInfo.link}>
        Pogledaj detalje →
      </Link>
    );
  }

  return (
    <section className="countdown">
      <div className="countdown-image" style={{ backgroundImage: 'url(' + eventInfo.image + ')' }}></div>
      <div className="countdown-overlay"></div>

      <div className="countdown-content">
        <div className="countdown-label">{eventInfo.label}</div>
        <div className="countdown-title">{eventInfo.title}</div>
        <div className="countdown-subtitle">{eventInfo.subtitle}</div>

        <div className="countdown-timer">
          <CountdownUnit value={timeLeft.days} label="Dana" />
          <span className="countdown-separator">:</span>
          <CountdownUnit value={timeLeft.hours} label="Sati" />
          <span className="countdown-separator">:</span>
          <CountdownUnit value={timeLeft.minutes} label="Min" />
          <span className="countdown-separator">:</span>
          <CountdownUnit value={timeLeft.seconds} label="Sek" />
        </div>

        {linkButton}
      </div>
    </section>
  );
};