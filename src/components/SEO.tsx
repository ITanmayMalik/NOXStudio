import { useLocation } from 'react-router-dom';
export default function SEO({
  title,
  description,
  missing = false,
}: {
  title: string;
  description: string;
  missing?: boolean;
}) {
  const path = useLocation().pathname;
  const canonical =
    'https://www.noxstdio.com' + path.replace(/\/$/, '').toLowerCase() + (path === '/' ? '/' : '');
  const full = title + ' | NOX Studio';
  const image = 'https://www.noxstdio.com/og-image.png';
  return (
    <>
      <title>{full}</title>
      <meta name="description" content={description} />
      {missing ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={canonical} />}
      <meta property="og:type" content={path.startsWith('/portfolio/') ? 'article' : 'website'} />
      <meta property="og:site_name" content="NOX Studio" />
      <meta property="og:title" content={full} />
      <meta property="og:url" content={canonical} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="NOX Studio — Structured design for your business." />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={full} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </>
  );
}
