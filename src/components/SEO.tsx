import { seoConfig, isSet } from '../seoConfig';
import { useLocation } from 'react-router-dom';
import { PROJECTS, type Project } from '../constants';
import { services } from '../serviceCatalog';

const base = 'https://www.noxstdio.com';
const studio = { '@id': base + '/#studio' };
const pageTypes: Record<string, string> = {
  '/about': 'AboutPage',
  '/contact': 'ContactPage',
  '/portfolio': 'CollectionPage',
};

function mainEntity(path: string, project?: Project) {
  if (project)
    return {
      '@type': 'CreativeWork',
      name: project.title,
      description: project.work,
      author: studio,
      image: base + '/work/' + project.id + '-1600.webp',
      url: base + path,
    };
  if (path === '/portfolio')
    return {
      '@type': 'ItemList',
      itemListElement: PROJECTS.map(({ id, title }, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: title,
        url: base + '/portfolio/' + id,
      })),
    };
  if (path === '/services')
    return {
      '@type': 'ItemList',
      itemListElement: services.map(({ id, name, summary }, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Service',
          name,
          description: summary,
          provider: studio,
          url: base + '/services#' + id,
          areaServed: ['Edmonton', 'Calgary', 'Worldwide'],
        },
      })),
    };
  if (path === '/' || path === '/about' || path === '/contact') return studio;
}

export default function SEO({
  title,
  description,
  missing = false,
  project,
  graph = [],
}: {
  title: string;
  description: string;
  missing?: boolean;
  project?: Project;
  graph?: Record<string, unknown>[];
}) {
  const path = useLocation().pathname.replace(/\/$/, '').toLowerCase() || '/';
  const canonical = base + path;
  const full = title === 'NOX Studio' || title.startsWith('NOX Studio | ') || title.endsWith(' | NOX Studio') ? title : title + ' | NOX Studio';
  const image = base + '/nox-studio-og-frame-the-idea.png';
  const trail = [['Home', '/']];
  if (project) trail.push(['Portfolio', '/portfolio']);
  if (path !== '/') trail.push([project?.title ?? title, path]);
  const page = {
    '@context': 'https://schema.org',
    '@type': pageTypes[path] ?? 'WebPage',
    '@id': canonical + '#webpage',
    url: canonical,
    name: full,
    description,
    inLanguage: 'en-CA',
    isPartOf: { '@id': base + '/#website' },
    publisher: studio,
    mainEntity: mainEntity(path, project),
    breadcrumb:
      trail.length > 1
        ? {
            '@type': 'BreadcrumbList',
            itemListElement: trail.map(([name, route], i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name,
              item: base + route,
            })),
          }
        : undefined,
  };
  return (
    <>
      <title>{full}</title>
      {!missing && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({'@context':'https://schema.org','@graph':[page,...graph,{'@type':'ProfessionalService','@id':base+'/#studio',name:'NOX Studio',address:{'@type':'PostalAddress',addressLocality:'Edmonton',addressRegion:'AB',addressCountry:'CA'},areaServed:['Edmonton','Calgary','Alberta','Canada','Worldwide'],...(isSet(seoConfig.PHONE)?{telephone:seoConfig.PHONE}:{}),sameAs:[seoConfig.GBP_URL,seoConfig.APPLE_MAPS_URL,seoConfig.YELP_URL,seoConfig.BBB_URL,seoConfig.CLUTCH_URL,seoConfig.DESIGNRUSH_URL,seoConfig.TRUSTPILOT_URL].filter(isSet)}]}).replaceAll('<', '\\u003c'),
          }}
        />
      )}
      <meta property="og:locale" content="en_CA" />
      <meta name="description" content={description} />
      <meta name="keywords" content={[title, 'NOX Studio', 'web design Edmonton', 'branding Edmonton', 'graphic design', 'app development', 'Calgary', 'Alberta'].join(', ')} />
      {missing ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={canonical} />}
      <meta property="og:type" content={path.startsWith('/portfolio/') ? 'article' : 'website'} />
      <meta property="og:site_name" content="NOX Studio" />
      <meta property="og:title" content={full} />
      <meta property="og:url" content={canonical} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="NOX Studio. Frame the idea. Build it to last." />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={full} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </>
  );
}
