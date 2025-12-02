import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import "./BreakingNewsTicker.css";

const BreakingNewsTicker = ({ headlines, t }) => {
  return (
    <div className="ticker-container">
      <div className="ticker-label">{t("breakingNews")}</div>
      <div className="ticker-content">
        {headlines.map((headline, index) => (
          <span key={index} className="ticker-item">
            {headline}
          </span>
        ))}
        {/* Duplicate for seamless loop if needed, though CSS animation handles basic scroll */}
        {headlines.map((headline, index) => (
          <span key={`dup-${index}`} className="ticker-item">
            {headline}
          </span>
        ))}
      </div>
    </div>
  );
};

BreakingNewsTicker.propTypes = {
  headlines: PropTypes.arrayOf(PropTypes.string).isRequired,
  t: PropTypes.func.isRequired,
};

export default BreakingNewsTicker;
