import { InstagramIcon } from './InstagramIcon.jsx';

export const AboutHero = ({ onWrite }) => {
  return (
    <section className="about-hero">
      <img className="about-hero-image" src="/nis-hero.jpg" alt="Niš" />
      <div className="about-hero-shade"></div>

      <div className="about-hero-content">
        <h1 className="about-hero-title">
          O nama i <em>kontakt</em>
        </h1>
        <p className="about-hero-text">
          NišEvents je platforma posvećena dešavanjima u Nišu: koncerti, festivali, izložbe,
          predstave i sve što vredi posetiti.
        </p>
        <div className="about-hero-buttons">
          <button type="button" className="about-button about-button-red" onClick={onWrite}>
            Piši nam ↓
          </button>
          <a
            className="about-button about-button-outline"
            href="https://www.instagram.com/nisevents.018"
            target="_blank"
            rel="noopener noreferrer"
          >
            <InstagramIcon size={17} />
            Instagram
          </a>
        </div>
      </div>
    </section>
  );
};