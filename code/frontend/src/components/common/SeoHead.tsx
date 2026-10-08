import React, { useEffect } from 'react';

export interface SeoHeadProps {
  title?: string;
  description?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'product';
  schema?: Record<string, unknown> | Array<Record<string, unknown>>;
}

const DEFAULT_TITLE = 'Wayfarer Sri Lanka | Curated Luxury Tours & Private Chauffeurs';
const DEFAULT_DESCRIPTION =
  'Discover tailor-made Sri Lanka tours, luxury private chauffeur transport, expert national tour guides, and seamless instant travel booking.';
const DEFAULT_OG_IMAGE = 'https://wayfarersrilanka.com/images/wayfarer_brand_icon.jpg';
const BASE_URL = 'https://wayfarersrilanka.com';

export const SeoHead: React.FC<SeoHeadProps> = ({
  title,
  description = DEFAULT_DESCRIPTION,
  canonicalUrl,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = 'website',
  schema,
}) => {
  useEffect(() => {
    // 1. Update Document Title
    const formattedTitle = title
      ? title.includes('Wayfarer')
        ? title
        : `${title} | Wayfarer Sri Lanka`
      : DEFAULT_TITLE;
    document.title = formattedTitle;

    // Helper to create or update meta tags
    const setMetaTag = (attribute: string, key: string, content: string) => {
      let element = document.querySelector(`meta[${attribute}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // 2. Primary Meta Tags
    setMetaTag('name', 'description', description);

    // 3. OpenGraph Tags
    setMetaTag('property', 'og:title', formattedTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('property', 'og:type', ogType);
    if (canonicalUrl) {
      setMetaTag('property', 'og:url', canonicalUrl.startsWith('http') ? canonicalUrl : `${BASE_URL}${canonicalUrl}`);
    }

    // 4. Twitter Tags
    setMetaTag('name', 'twitter:title', formattedTitle);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', ogImage);

    // 5. Canonical Link
    let canonicalElement = document.querySelector('link[rel="canonical"]');
    if (canonicalUrl) {
      const fullCanonical = canonicalUrl.startsWith('http') ? canonicalUrl : `${BASE_URL}${canonicalUrl}`;
      if (!canonicalElement) {
        canonicalElement = document.createElement('link');
        canonicalElement.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalElement);
      }
      canonicalElement.setAttribute('href', fullCanonical);
    }

    // 6. JSON-LD Dynamic Schema
    let scriptTag: HTMLScriptElement | null = null;
    if (schema) {
      scriptTag = document.createElement('script');
      scriptTag.type = 'application/ld+json';
      scriptTag.id = 'dynamic-seo-schema';
      scriptTag.text = JSON.stringify(schema);
      document.head.appendChild(scriptTag);
    }

    return () => {
      // Cleanup dynamically injected schema on unmount/page change
      if (scriptTag && scriptTag.parentNode) {
        scriptTag.parentNode.removeChild(scriptTag);
      }
    };
  }, [title, description, canonicalUrl, ogImage, ogType, schema]);

  return null;
};
