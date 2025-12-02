import { useEffect } from "react";
import PropTypes from "prop-types";

/**
 * SEO Component for managing dynamic meta tags
 * Updates document title and meta tags based on current page/article
 */
const SEO = ({
  title,
  description,
  keywords,
  image,
  url,
  type = "website",
  article = null,
  language = "ar",
}) => {
  useEffect(() => {
    // Update document title
    if (title) {
      document.title = title;
    }

    // Update or create meta tags
    const updateMetaTag = (name, content, isProperty = false) => {
      if (!content) return;

      const attribute = isProperty ? "property" : "name";
      let element = document.querySelector(`meta[${attribute}="${name}"]`);

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    // Update basic meta tags
    updateMetaTag("description", description);
    updateMetaTag("keywords", keywords);
    updateMetaTag("language", language === "ar" ? "Arabic" : "English");

    // Update Open Graph tags
    updateMetaTag("og:title", title, true);
    updateMetaTag("og:description", description, true);
    updateMetaTag("og:type", type, true);
    updateMetaTag("og:url", url, true);
    updateMetaTag("og:image", image, true);
    updateMetaTag("og:locale", language === "ar" ? "ar_EG" : "en_US", true);

    // Update Twitter Card tags
    updateMetaTag("twitter:title", title);
    updateMetaTag("twitter:description", description);
    updateMetaTag("twitter:image", image);
    updateMetaTag("twitter:card", "summary_large_image");

    // Update canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (url) {
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.appendChild(canonical);
      }
      canonical.setAttribute("href", url);
    }

    // Update language and direction
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    // Add structured data for articles
    if (article && type === "article") {
      const structuredData = {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        headline: article.title,
        description: article.summary || description,
        image: article.imageUrl || image,
        datePublished: article.pubDate || new Date().toISOString(),
        dateModified: article.pubDate || new Date().toISOString(),
        author: {
          "@type": "Organization",
          name: "Read Up News",
        },
        publisher: {
          "@type": "Organization",
          name: "Read Up News",
          logo: {
            "@type": "ImageObject",
            url: "https://readup.news/logo.svg",
          },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": url,
        },
      };

      // Remove existing structured data script if any
      const existingScript = document.querySelector(
        'script[data-type="article-structured-data"]'
      );
      if (existingScript) {
        existingScript.remove();
      }

      // Add new structured data
      const script = document.createElement("script");
      script.setAttribute("type", "application/ld+json");
      script.setAttribute("data-type", "article-structured-data");
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }
  }, [title, description, keywords, image, url, type, article, language]);

  return null; // This component doesn't render anything
};

SEO.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  keywords: PropTypes.string,
  image: PropTypes.string,
  url: PropTypes.string,
  type: PropTypes.oneOf(["website", "article"]),
  article: PropTypes.shape({
    title: PropTypes.string,
    summary: PropTypes.string,
    imageUrl: PropTypes.string,
    pubDate: PropTypes.string,
  }),
  language: PropTypes.oneOf(["ar", "en"]),
};

export default SEO;
