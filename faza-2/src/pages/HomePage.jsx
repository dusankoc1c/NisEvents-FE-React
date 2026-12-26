import { useEffect, useState } from 'react';
import { SeoHead } from '../components/SeoHead.jsx';
import { HeroSection } from '../components/HeroSection.jsx';
import { CountdownSection } from '../components/CountdownSection.jsx';
import { FeaturedSection } from '../components/FeaturedSection.jsx';
import { PartnersSection } from '../components/PartnersSection.jsx';
import { Reveal } from '../components/Reveal.jsx';
import { CategoryFilter } from '../components/CategoryFilter.jsx';
import { UpcomingSection } from '../components/UpcomingSection.jsx';
import {
  getPublicEvents,
  getPublicFeaturedEvents,
  getPublicCategories,
  getPublicVenues
} from '../api/publicApi.js';
import { CATEGORY_BUTTONS, COUNTDOWN_EVENT } from '../data/siteConfig.js';
import {
  getUpcomingEvents,
  filterByCategory,
  getVenueNames,
  filterByDayAndVenue
} from '../utils/homeFilters.js';
import '../styles/home.css';

const EVENTS_PER_PAGE = 10;

export const HomePage = () => {
  // Podaci sa servera
  const [events, setEvents] = useState([]);
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [categories, setCategories] = useState([]);
  const [venueCount, setVenueCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const [activeCategorySlug, setActiveCategorySlug] = useState('');
  const [activeDay, setActiveDay] = useState('');
  const [activeVenue, setActiveVenue] = useState('');
  const [isShowingAll, setIsShowingAll] = useState(false);

  // ucitavanja
  useEffect(() => {
    async function loadData() {
      try {
        const results = await Promise.all([
          getPublicEvents(),
          getPublicFeaturedEvents(),
          getPublicCategories(),
          getPublicVenues()
        ]);

        setEvents(results[0]);
        setFeaturedEvents(results[1]);
        setCategories(results[2]);
        setVenueCount(results[3].length);
      } catch {
        setErrorMessage('Greška pri učitavanju događaja. Pokušaj ponovo kasnije.');
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, []);

  // Akcije
  
  function handleCategoryChange(slug) {
    if (slug === activeCategorySlug) {
      setActiveCategorySlug('');
    } else {
      setActiveCategorySlug(slug);
    }

    setActiveDay('');
    setActiveVenue('');
    setIsShowingAll(false);
  }

  function handleDayChange(dayValue) {
    setActiveDay(dayValue);
    setIsShowingAll(false);
  }

  function handleVenueChange(venueName) {
    setActiveVenue(venueName);
    setIsShowingAll(false);
  }

  function handleShowAll() {
    setIsShowingAll(true);
  }

  // izvedeni podaci
  const upcomingEvents = getUpcomingEvents(events);
  const upcomingFeatured = getUpcomingEvents(featuredEvents);

  let activeCategoryId = null;
  for (let index = 0; index < categories.length; index++) {
    if (categories[index].slug === activeCategorySlug) {
      activeCategoryId = categories[index].id;
    }
  }

  const categoryEvents = filterByCategory(upcomingEvents, activeCategoryId);
  const venueNames = getVenueNames(categoryEvents);
  const filteredEvents = filterByDayAndVenue(categoryEvents, activeDay, activeVenue);

  let visibleEvents = filteredEvents;
  if (!isShowingAll) {
    visibleEvents = filteredEvents.slice(0, EVENTS_PER_PAGE);
  }

  const remainingCount = filteredEvents.length - visibleEvents.length;

  // priprema
  let statusMessage = '';
  if (isLoading) {
    statusMessage = 'Učitavanje događaja...';
  } else if (errorMessage !== '') {
    statusMessage = errorMessage;
  }

  let eventCountText = '—';
  let venueCountText = '—';
  if (statusMessage === '') {
    eventCountText = upcomingEvents.length;
    venueCountText = venueCount;
  }

  // prikaz
  return (
    <>
      <SeoHead
        title="Dešavanja u Nišu - Izlasci, Noćni Život, Koncerti | NišEvents"
        description="Šta se dešava u Nišu ovaj vikend? Koncerti, festivali, živa muzika, noćni život i sve što vredi posetiti. Gde izaći u Nišu — sve na jednom mestu, uvek ažurirano."
        path="/"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'NišEvents',
            alternateName: ['Nis Events', 'NisEvents', 'Niš Events'],
            url: 'https://nisevents.com/',
            description: 'Platforma za dešavanja u Nišu — koncerti, festivali, izložbe i noćni život',
            inLanguage: 'sr',
            potentialAction: {
              '@type': 'SearchAction',
              target: 'https://nisevents.com/?q={search_term_string}',
              'query-input': 'required name=search_term_string'
            }
          },
          {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'NišEvents',
            url: 'https://nisevents.com/',
            description: 'Platforma za sva dešavanja u Nišu',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Niš',
              addressRegion: 'Nišavski okrug',
              addressCountry: 'RS'
            }
          }
        ]}
      />

      <HeroSection
        eventCount={eventCountText}
        venueCount={venueCountText}
        categoryCount={CATEGORY_BUTTONS.length}
        events={upcomingEvents}
        statusMessage={statusMessage}
      />

      <CountdownSection eventInfo={COUNTDOWN_EVENT} />

      <FeaturedSection statusMessage={statusMessage} events={upcomingFeatured} />

      {/* PROMENA: partneri i kategorije se pojavljuju pri skrolu */}
      <Reveal>
        <PartnersSection />
      </Reveal>

      <Reveal>
        <CategoryFilter activeSlug={activeCategorySlug} onChange={handleCategoryChange} />
      </Reveal>

      <UpcomingSection
        statusMessage={statusMessage}
        events={visibleEvents}
        totalCount={filteredEvents.length}
        remainingCount={remainingCount}
        activeDay={activeDay}
        onDayChange={handleDayChange}
        venueNames={venueNames}
        activeVenue={activeVenue}
        onVenueChange={handleVenueChange}
        onShowAll={handleShowAll}
      />
    </>
  );
};