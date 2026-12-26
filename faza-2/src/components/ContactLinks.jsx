import {InstagramIcon} from './InstagramIcon.jsx';

const ContactLink = ({url, title, text}) => {
    return (
        <a className="contact-link" href={url} target="_blank" rel="noopener noreferrer">
      <InstagramIcon size={24} />
      <span className="contact-link-body">
        <span className="contact-link-title">{title}</span>
        <span className="contact-link-text">{text}</span>
      </span>
      <span className="contact-link-arrow">→</span>
    </a>
  );
};

export const ContactLinks = () => {
  return (
    <div className="contact-links">
      <ContactLink
        url="https://www.instagram.com/nisevents.018"
        title="@nisevents.018"
        text="Prati nas ili pošalji flajer u poruci"
      />
      <ContactLink
        url="https://www.instagram.com/dk3development"
        title="DK3Development Studio"
        text="Razvio sajt · @dk3development"
      />
    </div>
  );
};
