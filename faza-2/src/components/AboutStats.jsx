import { CountUp } from './CountUp.jsx';
import { USERS_COUNT_TEXT } from '../data/contactConfig.js';

const AboutStat = ({ label, children }) => {
  return (
    <div className="about-stat">
      <div className="about-stat-value">{children}</div>
      <div className="about-stat-label">{label}</div>
    </div>
  );
};

export const AboutStats = ({ venueCount }) => {
  let venueValue = '—';

  if (venueCount !== null) {
    venueValue = <CountUp target={venueCount} />;
  }

  return (
    <div className="about-stats">
      <AboutStat label="korisnika">{USERS_COUNT_TEXT}</AboutStat>
      <AboutStat label="mesta u Nišu">{venueValue}</AboutStat>
      <AboutStat label="besplatno za posetioce">100%</AboutStat>
    </div>
  );
};