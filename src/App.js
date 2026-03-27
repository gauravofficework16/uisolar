import React, { useState, useEffect } from 'react';
import Card from './components/Card';
import { cardsData } from './data/cardsData';
import './styles/global.css';

function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1>UISOLAR</h1>
          <p>Hover on a card to explore — click to visit</p>
        </div>

        {/* Theme Toggle */}
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          <div className="toggle-knob">
            {theme === 'dark' ? '🌙' : '☀️'}
          </div>
        </button>
      </header>

      {/* Cards */}
      <section className="cards-grid">
        {cardsData.map((card) => (
          <Card
            key={card.id}
            icon={card.icon}
            title={card.title}
            description={card.description}
            backText={card.backText}
            link={card.link}
            tag={card.tag}
          />
        ))}
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>UISOLAR 2024 — All rights reserved</p>
      </footer>
    </div>
  );
}

export default App;
