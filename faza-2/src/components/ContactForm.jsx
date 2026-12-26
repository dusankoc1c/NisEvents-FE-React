import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { TopicChips } from './TopicChips.jsx';
import { ContactField } from './ContactField.jsx';
import {
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
  EMAILJS_PUBLIC_KEY,
  EVENT_SUGGESTION_TOPIC
} from '../data/contactConfig.js';
import {
  createEmptyContactForm,
  validateContactForm,
  buildTemplateParams
} from '../utils/contactForm.js';

const MESSAGE_MAX_LENGTH = 2000;

export const ContactForm = ({topic, onTopicChange, isSent, onSentChange}) => {
    const [formData, setFormData] = useState(createEmptyContactForm());
    const [isSending, setIsSending] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    function updateField(fieldName, value){
        setFormData(previousForm => ({
            ...previousForm, [fieldName]: value
        }));
    }

    async function handleSubmit(event){
        event.preventDefault();
        const validationMessage = validateContactForm(formData);
        if(validationMessage !== ''){
            setErrorMessage(validationMessage);
            return;
        }

        if (EMAILJS_SERVICE_ID === '' || EMAILJS_TEMPLATE_ID === '' || EMAILJS_PUBLIC_KEY === '') {
        setErrorMessage('EmailJS nije podešen (src/data/contactConfig.js).');
        return;
        }

        setIsSending(true);
        setErrorMessage('');

        try {
        await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            buildTemplateParams(formData, topic),
            { publicKey: EMAILJS_PUBLIC_KEY }
        );

        setFormData(createEmptyContactForm());
        onSentChange(true);
        } catch (error) {
        setErrorMessage('Greška pri slanju. Pokušaj ponovo ili nam piši na Instagramu.');
        } finally {
        setIsSending(false);
        }
    }

   let buttonText = 'Pošalji poruku';
  let messagePlaceholder = 'Tvoja poruka...';
  let errorBox = null;

  if (isSending) {
    buttonText = 'Slanje...';
  }

  if (topic === EVENT_SUGGESTION_TOPIC) {
    messagePlaceholder = 'Naziv događaja, datum, vreme i mesto...';
  }

  if (errorMessage !== '') {
    errorBox = (
      <p className="contact-error" role="alert">
        {errorMessage}
      </p>
    );
  }

  if (isSent) {
    return (
      <div className="contact-card contact-success" id="kontakt" role="status">
        <span className="contact-success-mark">✓</span>
        <h2 className="about-title">
          Poruka je <span>poslata</span>
        </h2>
        <p className="contact-note">Javićemo ti se u roku od 24 sata.</p>
        <button type="button" className="about-button about-button-outline" onClick={() => onSentChange(false)}>
          Pošalji novu poruku
        </button>
      </div>
    );
  }

  return (
    <form className="contact-card" id="kontakt" onSubmit={handleSubmit} noValidate>
      <div>
        <h2 className="about-title">
          Pošalji <span>poruku</span>
        </h2>
        <p className="contact-note">Odgovaramo u roku od 24 sata.</p>
      </div>

      <TopicChips activeTopic={topic} onChange={onTopicChange} />

      <ContactField label="Ime i prezime" htmlFor="contact-name">
        <input
          className="contact-control"
          id="contact-name"
          type="text"
          autoComplete="name"
          maxLength={100}
          placeholder="Marko Marković"
          value={formData.name}
          onChange={(event) => updateField('name', event.target.value)}
        />
      </ContactField>

      <ContactField label="Email adresa" htmlFor="contact-email">
        <input
          className="contact-control"
          id="contact-email"
          type="email"
          autoComplete="email"
          maxLength={200}
          placeholder="marko@email.com"
          value={formData.email}
          onChange={(event) => updateField('email', event.target.value)}
        />
      </ContactField>

      <ContactField label="Poruka" htmlFor="contact-message">
        <textarea
          className="contact-control contact-textarea"
          id="contact-message"
          maxLength={MESSAGE_MAX_LENGTH}
          placeholder={messagePlaceholder}
          value={formData.message}
          onChange={(event) => updateField('message', event.target.value)}
        />
        <span className="contact-counter">
          {formData.message.length} / {MESSAGE_MAX_LENGTH}
        </span>
      </ContactField>

      {errorBox}

      <button type="submit" className="about-button about-button-red contact-submit" disabled={isSending}>
        {buttonText}
      </button>
    </form>
  );
};
