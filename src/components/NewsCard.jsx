import React from "react";
import PropTypes from "prop-types";
import { Clock, User, Share2 } from "lucide-react";
import "./NewsCard.css";

const CardMeta = ({ date, readingTime, variant }) => (
  <div className="card-meta">
    <span className="meta-item">
      <Clock size={14} /> {date}
    </span>
    <span className="meta-item">• {readingTime} min read</span>
    {variant === "hero" && (
      <>
        <span className="meta-item">
          <User size={14} /> By Admin
        </span>
      </>
    )}
  </div>
);

CardMeta.propTypes = {
  date: PropTypes.string,
  readingTime: PropTypes.number,
  variant: PropTypes.string,
};

const CardCategory = ({ category }) => (
  <span className="card-category">{category}</span>
);

CardCategory.propTypes = {
  category: PropTypes.string,
};

const NewsCard = ({
  title,
  summary,
  imageUrl,
  onClick,
  t,
  variant = "standard",
  category = "General",
  date = "Just now",
}) => {
  // Truncate summary if it exceeds 100 characters for standard cards
  const truncatedSummary =
    summary.length > 100 ? `${summary.substring(0, 100)}...` : summary;

  // Calculate reading time (approx 200 words per minute)
  const wordCount = (summary + (title || "")).split(/\s+/).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  const handleShare = async (e) => {
    e.stopPropagation();
    if (navigator.share) {
      try {
        await navigator.share({
          title: title,
          text: summary,
          url: window.location.href, // Ideally this should be the article URL
        });
      } catch (err) {
        console.log("Error sharing:", err);
      }
    } else {
      // Fallback or alert
      alert("Sharing is not supported on this browser");
    }
  };

  if (variant === "hero") {
    return (
      <article className={`news-card hero`} onClick={onClick}>
        <div className="card-image-wrapper">
          <img src={imageUrl} alt={title} loading="lazy" />
          <div className="overlay-gradient"></div>
        </div>
        <div className="card-content">
          <CardCategory category={category} />
          <CardMeta date={date} readingTime={readingTime} variant={variant} />
          <h2 className="card-title">{title}</h2>
        </div>
      </article>
    );
  }

  if (variant === "sub-hero") {
    return (
      <article className={`news-card sub-hero`} onClick={onClick}>
        <div className="card-image-wrapper">
          <img src={imageUrl} alt={title} loading="lazy" />
        </div>
        <div className="card-content">
          <CardMeta date={date} readingTime={readingTime} variant={variant} />
          <h3 className="card-title">{title}</h3>
        </div>
      </article>
    );
  }

  if (variant === "list") {
    return (
      <article className={`news-card list`} onClick={onClick}>
        <div className="card-image-wrapper">
          <img src={imageUrl} alt={title} loading="lazy" />
        </div>
        <div className="card-content">
          <CardCategory category={category} />
          <CardMeta date={date} readingTime={readingTime} variant={variant} />
          <h3 className="card-title">{title}</h3>
        </div>
      </article>
    );
  }

  // Standard Card
  return (
    <article className={`news-card standard`} onClick={onClick}>
      <div className="card-image-wrapper">
        <img src={imageUrl} alt={title} loading="lazy" />
        <CardCategory category={category} />
      </div>
      <div className="card-content">
        <CardMeta date={date} readingTime={readingTime} variant={variant} />
        <h3 className="card-title">{title}</h3>
        <p className="card-summary">{truncatedSummary}</p>
        <div className="card-footer">
          <button className="read-more">{t("readArticle")}</button>
          <button
            className="share-btn"
            onClick={handleShare}
            aria-label="Share"
          >
            <Share2 size={16} />
          </button>
        </div>
      </div>
    </article>
  );
};

NewsCard.propTypes = {
  title: PropTypes.string.isRequired,
  summary: PropTypes.string.isRequired,
  imageUrl: PropTypes.string.isRequired,
  onClick: PropTypes.func,
  t: PropTypes.func.isRequired,
  variant: PropTypes.oneOf(["standard", "hero", "sub-hero", "list"]),
  category: PropTypes.string,
  date: PropTypes.string,
};

export default NewsCard;
