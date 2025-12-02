import React from "react";
import PropTypes from "prop-types";
import NewsCard from "./NewsCard";
import "./HomePage.css";

const HomePage = ({
  articles,
  onArticleClick,
  onLoadMore,
  hasMore,
  isLoadingMore,
  t,
}) => {
  // Distribute articles to different sections
  const heroArticle = articles[0];
  const subHeroArticles = articles.slice(1, 3);
  const trendingArticles = articles.slice(3, 7);
  const featuredArticles = articles.slice(7);

  if (!heroArticle) return null;

  return (
    <main className="container home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-main">
          <NewsCard
            {...heroArticle}
            variant="hero"
            onClick={() => onArticleClick(heroArticle)}
            t={t}
            category="Environment" // You might want to map this from article data if available
          />
        </div>
        <div className="hero-side">
          {subHeroArticles.map((article) => (
            <NewsCard
              key={article.id}
              {...article}
              variant="sub-hero"
              onClick={() => onArticleClick(article)}
              t={t}
              category="Technology"
            />
          ))}
        </div>
      </section>

      {/* Trending Section */}
      <section className="trending-section">
        <div className="section-header">
          <h2 className="section-title">
            <span>Trending News</span>
          </h2>
          <div className="section-tabs">
            <button className="active">All</button>
            <button>Travel</button>
            <button>Finance</button>
            <button>Health</button>
            <button>Sports</button>
          </div>
        </div>

        <div className="trending-grid">
          {trendingArticles.map((article) => (
            <NewsCard
              key={article.id}
              {...article}
              variant="list"
              onClick={() => onArticleClick(article)}
              t={t}
            />
          ))}
          {/* Fill with more list items if needed or reuse trendingArticles */}
          {trendingArticles.length < 4 &&
            trendingArticles.map((article) => (
              <NewsCard
                key={`dup-${article.id}`}
                {...article}
                variant="list"
                onClick={() => onArticleClick(article)}
                t={t}
              />
            ))}
        </div>
      </section>

      {/* Featured Section */}
      <section className="featured-section">
        <div className="section-header">
          <h2 className="section-title">
            <span>Featured Stories</span>
          </h2>
        </div>

        <div className="featured-grid">
          {featuredArticles.map((article) => (
            <NewsCard
              key={article.id}
              {...article}
              variant="standard"
              onClick={() => onArticleClick(article)}
              t={t}
            />
          ))}
        </div>
      </section>

      {hasMore && (
        <div className="load-more-container">
          <button
            className="load-more-btn"
            onClick={onLoadMore}
            disabled={isLoadingMore}
          >
            {isLoadingMore ? (
              <>
                <div className="small-spinner"></div>
                {t("loadingNews")}
              </>
            ) : (
              t("loadMore")
            )}
          </button>
        </div>
      )}

      {!hasMore && articles.length > 0 && (
        <div className="no-more-news">{t("noMoreNews")}</div>
      )}
    </main>
  );
};

HomePage.propTypes = {
  articles: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      title: PropTypes.string.isRequired,
      summary: PropTypes.string.isRequired,
      imageUrl: PropTypes.string.isRequired,
    })
  ).isRequired,
  onArticleClick: PropTypes.func.isRequired,
  onLoadMore: PropTypes.func.isRequired,
  hasMore: PropTypes.bool.isRequired,
  isLoadingMore: PropTypes.bool.isRequired,
  t: PropTypes.func.isRequired,
};

export default HomePage;
