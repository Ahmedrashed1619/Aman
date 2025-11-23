import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

const SEO = ({
  title,
  description,
  keywords,
  ogTitle,
  ogDescription,
  ogImage,
  ogType = "website",
  canonicalUrl,
  structuredData,
}) => {
  const { language } = useLanguage();
  const location = useLocation();

  // Get base URL (you should replace this with your actual domain)
  const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
  const currentUrl = canonicalUrl || `${baseUrl}${location.pathname}`;
  const defaultImage = `${baseUrl}/logo.webp`;

  useEffect(() => {
    // Update document title
    if (title) {
      document.title = title;
    }

    // Update or create meta tags
    const updateMetaTag = (name, content, isProperty = false) => {
      if (!content) return;

      const attribute = isProperty ? "property" : "name";
      let meta = document.querySelector(`meta[${attribute}="${name}"]`);

      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(attribute, name);
        document.head.appendChild(meta);
      }

      meta.setAttribute("content", content);
    };

    // Basic meta tags
    updateMetaTag("description", description);
    updateMetaTag("keywords", keywords);

    // Open Graph tags
    updateMetaTag("og:title", ogTitle || title, true);
    updateMetaTag("og:description", ogDescription || description, true);
    updateMetaTag("og:image", ogImage || defaultImage, true);
    updateMetaTag("og:url", currentUrl, true);
    updateMetaTag("og:type", ogType, true);
    updateMetaTag("og:locale", language === "ar" ? "ar_AE" : "en_US", true);
    updateMetaTag("og:site_name", "Aman Al Nukhba", true);

    // Twitter Card tags
    updateMetaTag("twitter:card", "summary_large_image", true);
    updateMetaTag("twitter:title", ogTitle || title, true);
    updateMetaTag("twitter:description", ogDescription || description, true);
    updateMetaTag("twitter:image", ogImage || defaultImage, true);

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", currentUrl);

    // Language alternates
    const alternateEn = document.querySelector(
      'link[rel="alternate"][hreflang="en"]'
    );
    const alternateAr = document.querySelector(
      'link[rel="alternate"][hreflang="ar"]'
    );

    if (!alternateEn) {
      const linkEn = document.createElement("link");
      linkEn.setAttribute("rel", "alternate");
      linkEn.setAttribute("hreflang", "en");
      linkEn.setAttribute("href", `${baseUrl}${location.pathname}`);
      document.head.appendChild(linkEn);
    } else {
      alternateEn.setAttribute("href", `${baseUrl}${location.pathname}`);
    }

    if (!alternateAr) {
      const linkAr = document.createElement("link");
      linkAr.setAttribute("rel", "alternate");
      linkAr.setAttribute("hreflang", "ar");
      linkAr.setAttribute("href", `${baseUrl}${location.pathname}`);
      document.head.appendChild(linkAr);
    } else {
      alternateAr.setAttribute("href", `${baseUrl}${location.pathname}`);
    }

    // Structured Data (JSON-LD)
    let structuredDataScript = document.getElementById("structured-data");
    if (structuredData) {
      if (structuredDataScript) {
        structuredDataScript.remove();
      }
      structuredDataScript = document.createElement("script");
      structuredDataScript.id = "structured-data";
      structuredDataScript.type = "application/ld+json";
      structuredDataScript.textContent = JSON.stringify(structuredData);
      document.head.appendChild(structuredDataScript);
    } else if (structuredDataScript) {
      structuredDataScript.remove();
    }
  }, [
    title,
    description,
    keywords,
    ogTitle,
    ogDescription,
    ogImage,
    ogType,
    currentUrl,
    defaultImage,
    language,
    location.pathname,
    structuredData,
    baseUrl,
  ]);

  return null;
};

export default SEO;
