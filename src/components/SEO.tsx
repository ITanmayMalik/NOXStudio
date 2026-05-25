import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  keywords?: string;
}

export default function SEO({ 
  title, 
  description, 
  canonical, 
  ogType = 'website',
  ogImage = 'https://www.noxstdio.com/noxstudiologo.png',
  keywords
}: SEOProps) {
  const siteName = 'NOX. Studio';
  const fullTitle = title ? `${title} | ${siteName}` : `${siteName} | High-Performance Design`;
  const defaultDesc = 'Global branding and web design studio headquartered in Calgary, Alberta. We build minimalist, high-impact visual systems and high-performance websites for businesses worldwide.';
  const defaultKeywords = "NOX Studio, NOX projects, global branding studio, web design Alberta, Edmonton design, Calgary creative agency, minimalist website design, worldwide design services, NOX.";

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description || defaultDesc} />
      <meta name="keywords" content={keywords || defaultKeywords} />
      {canonical && <link rel="canonical" href={canonical} />}

      {/* Structured Data: LocalBusiness / ProfessionalService */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["ProfessionalService", "LocalBusiness"],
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
          "knowsAbout": ["Web Development", "Branding", "UI/UX Design", "Graphic Design", "Web Design", "Managed Hosting"],
          "founder": {
            "@type": "Person",
            "name": "Tanmay Malik"
          },
          "priceRange": "$$"
        })}
      </script>

      {/* Structured Data: Organization */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "The NOX Projects",
          "url": "https://www.noxstdio.com",
          "logo": "https://www.noxstdio.com/noxstudiologo.png",
          "founder": {
            "@type": "Person",
            "name": "Tanmay Malik",
            "jobTitle": "Founder & Lead Developer"
          },
          "knowsAbout": ["Web Development", "UI/UX Design", "Visual Architecture", "Branding"]
        })}
      </script>

      {/* Structured Data: Website */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": "NOX Studio",
          "alternateName": "NOX.",
          "url": "https://www.noxstdio.com/",
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://www.noxstdio.com/portfolio?q={search_term_string}",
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
