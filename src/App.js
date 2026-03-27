import React from 'react';
import Card from './components/Card';
import { cardsData } from './data/cardsData';
import './styles/global.css';

function App() {
  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1>UISOLAR</h1>
        <p>Hover on a card to explore — click to visit</p>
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
