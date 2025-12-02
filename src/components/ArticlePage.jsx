import React from "react";
import PropTypes from "prop-types";
import "./ArticlePage.css";

const ArticlePage = ({ article, onBack, t }) => {
  if (!article) return null;

  return (
    <article className="article-page container">
      <button className="back-button" onClick={onBack}>
        &larr; {t("backToNews")}
      </button>
      <header className="article-header">
        <h1 className="article-title">{article.title}</h1>
        <div className="article-meta">
          <span className="article-date">
            {article.publishedAt
              ? new Date(article.publishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : new Date().toLocaleDateString()}
          </span>
          {article.source && (
            <span className="article-source"> • {article.source}</span>
          )}
          {article.author && (
            <span className="article-author">
              {" "}
              • {t("by")} {article.author}
            </span>
          )}
        </div>
      </header>
      <img
        src={article.imageUrl}
        alt={article.title}
        className="article-hero-image"
      />
      <div className="article-content">
        {!article.content && <p className="article-lead">{article.summary}</p>}

        {article.content ? (
          <div
            className="article-body"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        ) : (
          <div className="article-body">
            <p>{t("contentNotAvailable")}</p>
          </div>
        )}

        {article.url && (
          <div className="read-more-container">
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="read-more-link"
            >
              {t("readFullArticle")} {article.source} &rarr;
            </a>
          </div>
        )}
      </div>
    </article>
  );
};

ArticlePage.propTypes = {
  article: PropTypes.shape({
    title: PropTypes.string.isRequired,
    summary: PropTypes.string.isRequired,
    imageUrl: PropTypes.string.isRequired,
    publishedAt: PropTypes.string,
    source: PropTypes.string,
    author: PropTypes.string,
    content: PropTypes.string,
    url: PropTypes.string,
  }),
  onBack: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default ArticlePage;
