import { Helmet } from 'react-helmet-async';

const SITE_URL = 'https://nisevents.com';
const DEFAULT_IMAGE = SITE_URL + '/nis-hero.jpg';

// Zajednička komponenta za SEO <head> tagove po ruti: title, description,
// canonical, robots, Open Graph, Twitter Card i proizvoljan JSON-LD.
// Isti podaci se koriste i uživo (React Helmet menja <head> u browseru) i
// pri prerenderu statičnih ruta (scripts/prerender.mjs čita isti HTML izlaz).
export const SeoHead = ({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
  type = 'website',
  noindex = false,
  jsonLd = []
}) => {
  const url = SITE_URL + path;
  const robots = noindex ? 'noindex, nofollow' : 'index, follow';

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content="NišEvents" />
      <meta property="og:locale" content="sr_RS" />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {jsonLd.map((item, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(item)}
        </script>
      ))}
    </Helmet>
  );
};

export const SITE_BASE_URL = SITE_URL;
