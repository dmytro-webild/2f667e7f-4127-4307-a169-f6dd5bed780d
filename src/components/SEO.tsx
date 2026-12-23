import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackPageView } from "@/utils/analytics";

type SEOProps = {
  title: string;
  description: string;
  keywords?: string;
  canonicalPath?: string;
  ogType?: string;
  schemaData?: Record<string, unknown> | Record<string, unknown>[];
};

const DOMAIN = "https://thedcgteam.com";
const DEFAULT_OG_IMAGE = "https://img.b2bpic.net/free-photo/3d-rendering-business-meeting-working-room-office-building_105762-1972.jpg?_wi=2";

export default function SEO({
  title,
  description,
  keywords,
  canonicalPath,
  ogType = "website",
  schemaData,
}: SEOProps) {
  const location = useLocation();
  const currentPath = canonicalPath || location.pathname;
  const canonicalUrl = `${DOMAIN}${currentPath === "/" ? "" : currentPath}`;

  useEffect(() => {
    // 1. Update Document Title
    document.title = title;

    // Helper to set or update meta tags
    const setMetaTag = (nameOrProperty: string, content: string, isProperty = false) => {
      const selector = isProperty
        ? `meta[property="${nameOrProperty}"]`
        : `meta[name="${nameOrProperty}"]`;
      let el = document.head.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        if (isProperty) {
          el.setAttribute("property", nameOrProperty);
        } else {
          el.setAttribute("name", nameOrProperty);
        }
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    // 2. Meta Description & Keywords
    setMetaTag("description", description);
    if (keywords) {
      setMetaTag("keywords", keywords);
    }

    // 3. Canonical Link
    let canonicalLink = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", canonicalUrl);

    // 4. OpenGraph Tags
    setMetaTag("og:title", title, true);
    setMetaTag("og:description", description, true);
    setMetaTag("og:url", canonicalUrl, true);
    setMetaTag("og:site_name", "The Dean Consulting Group", true);
    setMetaTag("og:type", ogType, true);
    setMetaTag("og:image", DEFAULT_OG_IMAGE, true);

    // 5. Twitter Card Tags
    setMetaTag("twitter:card", "summary_large_image");
    setMetaTag("twitter:title", title);
    setMetaTag("twitter:description", description);
    setMetaTag("twitter:image", DEFAULT_OG_IMAGE);

    // 6. JSON-LD Structured Data
    const defaultOrgSchema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "The Dean Consulting Group",
      "url": DOMAIN,
      "logo": DEFAULT_OG_IMAGE,
      "description": "Comprehensive business solutions organization empowering enterprise growth through Strategy, Operations, and Execution.",
      "areaServed": "United States",
      "sameAs": [DOMAIN]
    };

    const defaultWebSiteSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "The Dean Consulting Group",
      "url": DOMAIN
    };

    const allSchemas = [
      defaultOrgSchema,
      defaultWebSiteSchema,
      ...(schemaData ? (Array.isArray(schemaData) ? schemaData : [schemaData]) : []),
    ];

    let jsonLdScript = document.getElementById("dcg-jsonld") as HTMLScriptElement | null;
    if (!jsonLdScript) {
      jsonLdScript = document.createElement("script");
      jsonLdScript.id = "dcg-jsonld";
      jsonLdScript.type = "application/ld+json";
      document.head.appendChild(jsonLdScript);
    }
    jsonLdScript.textContent = JSON.stringify(allSchemas);

    // 7. Analytics Page View Tracking
    trackPageView(location.pathname, title);
  }, [title, description, keywords, canonicalUrl, ogType, schemaData, location.pathname]);

  return null;
}
