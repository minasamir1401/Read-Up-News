import React, { useState, useEffect } from "react";
import {
  Search,
  Menu,
  X,
  Globe,
  Facebook,
  Twitter,
  Youtube,
  Instagram,
  ShoppingCart,
  User,
} from "lucide-react";
import PropTypes from "prop-types";
import "./HeaderNav.css";

const HeaderNav = ({
  language,
  onLanguageChange,
  categories,
  selectedCategory,
  onCategoryChange,
  onSearch, // New prop
  t,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const date = new Date();
    const options = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    setCurrentDate(
      date.toLocaleDateString(language === "ar" ? "ar-EG" : "en-US", options)
    );
  }, [language]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleLanguage = () => {
    onLanguageChange(language === "en" ? "ar" : "en");
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <header className="header-wrapper">
      {/* Top Bar - Dark Blue */}
      <div className="top-bar">
        <div className="container top-bar-content">
          <div className="top-bar-left">
            <span className="current-date">{currentDate}</span>
            <div className="weather-widget">
              <span className="weather-icon">☁️</span>
              <span>24°C London</span>
            </div>
          </div>

          <div className="top-bar-right">
            <div className="social-icons">
              <a href="#" aria-label="Facebook">
                <Facebook size={16} />
              </a>
              <a href="#" aria-label="Twitter">
                <Twitter size={16} />
              </a>
              <a href="#" aria-label="Youtube">
                <Youtube size={16} />
              </a>
              <a href="#" aria-label="Instagram">
                <Instagram size={16} />
              </a>
            </div>
            <button className="language-toggle" onClick={toggleLanguage}>
              <Globe size={14} />
              <span>{language === "en" ? "العربية" : "English"}</span>
            </button>
            <button className="subscribe-btn">Subscribe</button>
          </div>
        </div>
      </div>

      {/* Main Header - White */}
      <div className="main-header">
        <div className="container main-header-content">
          <div className="logo-section">
            <a href="/" className="brand-logo">
              <div className="brand-icon">B</div>
              <div className="brand-text">
                <span className="brand-name">BINDUZ</span>
                <span className="brand-tagline">NEWSPAPER</span>
              </div>
            </a>
          </div>

          <div className="desktop-nav">
            <nav className="nav-menu">
              {categories.slice(0, 6).map((category) => (
                <button
                  key={category.id}
                  className={`nav-item ${
                    selectedCategory === category.id ? "active" : ""
                  }`}
                  onClick={() => onCategoryChange(category.id)}
                >
                  {t(category.label)}
                </button>
              ))}
            </nav>
          </div>

          <div className="header-actions">
            {isSearchOpen ? (
              <form onSubmit={handleSearchSubmit} className="search-form">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("searchPlaceholder") || "Search..."}
                  className="search-input"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  className="close-search"
                >
                  <X size={18} />
                </button>
              </form>
            ) : (
              <button
                className="action-btn"
                aria-label="Search"
                onClick={() => setIsSearchOpen(true)}
              >
                <Search size={20} />
              </button>
            )}

            <button className="action-btn cart-btn" aria-label="Cart">
              <ShoppingCart size={20} />
              <span className="badge">0</span>
            </button>
            <button
              className="mobile-toggle"
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <nav className="mobile-nav-links">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`mobile-nav-link ${
                  selectedCategory === category.id ? "active" : ""
                }`}
                onClick={() => {
                  onCategoryChange(category.id);
                  setIsMenuOpen(false);
                }}
              >
                {t(category.label)}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

HeaderNav.propTypes = {
  language: PropTypes.string.isRequired,
  onLanguageChange: PropTypes.func.isRequired,
  categories: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    })
  ).isRequired,
  selectedCategory: PropTypes.string.isRequired,
  onCategoryChange: PropTypes.func.isRequired,
  onSearch: PropTypes.func.isRequired,
  t: PropTypes.func.isRequired,
};

export default HeaderNav;
