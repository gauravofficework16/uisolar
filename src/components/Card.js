import React from 'react';
import '../styles/Card.css';

const Card = ({ icon, title, description, backText, link, tag, onMouseEnter, onMouseLeave }) => {
  return (
    <div
      className="flip-card"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="flip-card-inner">
        {/* FRONT */}
        <div className="card-front">
          <span className="card-tag">{tag}</span>
          <div className="card-icon">{icon}</div>
          <h3 className="card-title">{title}</h3>
          <p className="card-desc">{description}</p>
          <div className="card-hint">
            <span>Hover to learn more</span>
            <span>→</span>
          </div>
        </div>

        {/* BACK */}
        <div className="card-back">
          <div className="card-back-content">
            <h3 className="card-back-title">{title}</h3>
            <p className="card-back-text">{backText}</p>
          </div>
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="card-back-link"
            onClick={(e) => e.stopPropagation()}
          >
            Visit Site <span className="arrow">→</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Card;
