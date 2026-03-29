import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearCompare, toggleCompare } from '../features/cards/cardsSlice';

const STAT_KEYS = ['hp', 'rarity', 'supertype'];

export default function ComparePanel() {
  const dispatch = useDispatch();
  const compareList = useSelector((s) => s.cards.compareList);

  if (compareList.length === 0) return null;

  return (
    <div className="compare-panel">
      <div className="compare-header">
        <span className="compare-title">⚡ Compare ({compareList.length}/3)</span>
        <button className="clear-compare" onClick={() => dispatch(clearCompare())}>
          Clear All
        </button>
      </div>
      <div className="compare-cards">
        {compareList.map((card) => (
          <div key={card.id} className="compare-card-item">
            <button className="remove-compare" onClick={() => dispatch(toggleCompare(card))}>✕</button>
            <img src={card.images?.small} alt={card.name} />
            <div className="compare-card-name">{card.name}</div>
            <div className="compare-card-stats">
              {card.hp && <span>HP: {card.hp}</span>}
              {card.types && <span>{card.types.join('/')}</span>}
              {card.rarity && <span>{card.rarity}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
