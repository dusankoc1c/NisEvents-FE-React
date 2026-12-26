import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { SeoHead } from '../components/SeoHead.jsx';
import { AboutHero } from '../components/AboutHero.jsx';
import { AboutStats } from '../components/AboutStats.jsx';
import { OrganizerCard } from '../components/OrganizerCard.jsx';
import { ContactForm } from '../components/ContactForm.jsx';
import { ContactLinks } from '../components/ContactLinks.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { getPublicVenues } from '../api/publicApi.js';
import { EVENT_SUGGESTION_TOPIC } from '../data/contactConfig.js';
import '../styles/home.css';
import '../styles/about.css';

function scrollToForm() {
  const formElement = document.getElementById('kontakt');

  if (formElement !== null) {
    formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export const AboutPage = () => {
  // ===== 1. STANJE =====
  const location = useLocation();
  const [venueCount, setVenueCount] = useState(null);
  const [topic, setTopic] = useState(EVENT_SUGGESTION_TOPIC);
  const [isSent, setIsSent] = useState(false);

  useEffect(() => {
    async function loadVenues() {
      try {
        const venues = await getPublicVenues();
        setVenueCount(venues.length);
      } catch {
        setVenueCount(null);
      }
    }

    loadVenues();
  }, []);


  useEffect(() => {
    if (location.hash === '#kontakt') {
      scrollToForm();
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [location.key, location.hash]);

  // ===== 3. AKCIJE =====
  function handleSuggestEvent() {
    setTopic(EVENT_SUGGESTION_TOPIC);
    setIsSent(false);
    scrollToForm();
  }

  // ===== 4. PRIKAZ =====
  return (
    <div className="about-page">
      <SeoHead
        title="O nama i Kontakt | NišEvents — Dešavanja u Nišu"
        description="Saznaj više o NišEvents platformi — jedinom mestu gde možeš pronaći sva dešavanja u Nišu. Koncerti, festivali, živa muzika, noćni život. Kontaktiraj nas."
        path="/about"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: 'O nama i Kontakt — NišEvents',
            url: 'https://nisevents.com/about',
            description: 'Kontakt stranica NišEvents platforme za dešavanja u Nišu',
            publisher: {
              '@type': 'Organization',
              name: 'NišEvents',
              url: 'https://nisevents.com/',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Niš',
                addressRegion: 'Nišavski okrug',
                addressCountry: 'RS'
              }
            }
          }
        ]}
      />

      <AboutHero onWrite={scrollToForm} />

      <div className="about-body">
        <AboutStats venueCount={venueCount} />

        <div className="about-layout">
          <div className="about-story">
            <Reveal>
              <h2 className="about-title">
                Niš na <span>jednom mestu</span>
              </h2>
              <p className="about-text">
                Cilj nam je da stanovnici i posetioci Niša uvek znaju šta se dešava u gradu, bez
                pretrage po različitim stranicama i grupama. Gde izaći i šta raditi ovaj vikend: sve
                je ovde, uvek ažurirano.
              </p>
            </Reveal>
            <Reveal>
              <OrganizerCard onSuggest={handleSuggestEvent} />
            </Reveal>
          </div>

          <ContactForm
            topic={topic}
            onTopicChange={setTopic}
            isSent={isSent}
            onSentChange={setIsSent}
          />

          <ContactLinks />
        </div>
      </div>
    </div>
  );
};