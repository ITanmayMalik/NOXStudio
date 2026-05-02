import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
}

export default function SEO({ 
  title, 
  description, 
  canonical, 
  ogType = 'website',
  ogImage = 'https://noxstdio.com/favicon.png' 
}: SEOProps) {
  const siteName = 'NOX. Studio';
  const fullTitle = title ? `${title} | ${siteName}` : `${siteName} | High-Performance Design Calgary`;
  const defaultDesc = 'Premier Alberta branding and web design studio. We build minimalist, high-impact visual systems for businesses that value speed and precision.';

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description || defaultDesc} />
      <meta name="keywords" content="NOX Studio, NOX projects, global branding studio, web design Alberta, Edmonton design, Calgary creative agency, minimalist website design, worldwide design services, NOX." />
      {canonical && <link rel="canonical" href={canonical} />}

      {/* Structured Data: LocalBusiness */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          "name": "NOX Studio",
          "alternateName": ["NOX.", "NOX projects"],
          "image": "https://www.noxstdio.com/noxstudiologo.png",
          "@id": "https://www.noxstdio.com",
          "url": "https://www.noxstdio.com",
          "telephone": "",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Calgary",
            "addressRegion": "AB",
            "addressCountry": "CA"
          },
          "areaServed": [
            { "@type": "Country", "name": "Worldwide" },
            { "@type": "City", "name": "Calgary" },
            { "@type": "City", "name": "Edmonton" }
          ],
          "priceRange": "$$"
        })}
      </script>

      {/* Structured Data: Website */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "NOX Studio",
          "alternateName": "NOX.",
          "url": "https://noxstdio.com/",
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://noxstdio.com/portfolio?q={search_term_string}",
            "query-input": "required name=search_term_string"
          }
        })}
      </script>

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || defaultDesc} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={siteName} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description || defaultDesc} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}
