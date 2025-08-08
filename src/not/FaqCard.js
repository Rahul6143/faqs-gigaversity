import React, { useState } from 'react';
import './Card.css';

function Card({ question, answer, number }) {
  const [flipped, setFlipped] = useState(false);

  const handleFlip = () => setFlipped(f => !f);

  return (
    <div className="card" onClick={handleFlip}>
      <div className={`card-inner${flipped ? ' flipped' : ''}`}>
        <div className="card-front">
          <span className="card-number-circle front">{number}</span>
          <h3>{question}</h3>
        </div>
        <div className="card-back">
          <span className="card-number-circle back">{number}</span>
          <p>{answer}</p>
        </div>
      </div>
    </div>
  );
}

export default Card;