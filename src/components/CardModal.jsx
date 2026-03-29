import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite, toggleCompare } from '../features/cards/cardsSlice';

const TYPE_COLORS = {
  Fire: '#FF6B35',
  Water: '#4CC9F0',
  Grass: '#57CC99',
  Lightning: '#FFD60A',
  Psychic: '#C77DFF',
  Fighting: '#E07A5F',
  Darkness: '#333366',
  Metal: '#B8C0CC',
  Dragon: '#7400B8',
  Fairy: '#FF85A1',
  Colorless: '#ADB5BD',
};

export default function CardModal({ card, onClose }) {
  const dispatch = useDispatch();
  const favorites = useSelector((s) => s.cards.favorites);
  const compareList = useSelector((s) => s.cards.compareList);
  const isFav = favorites.some((f) => f.id === card.id);
  const isCompared = compareList.some((c) => c.id === card.id);

  useEffect(() => {
    const handleKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const mainType = card.types?.[0] || 'Colorless';
  const typeColor = TYPE_COLORS[mainType] || '#ADB5BD';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="modal-body">
          <div className="modal-left">
            <div className="modal-img-wrap" style={{ '--type-color': typeColor }}>
              <img src={card.images?.large || card.images?.small} alt={card.name} />
            </div>
            <div className="modal-actions">
              <button
                className={`action-btn fav-btn ${isFav ? 'active' : ''}`}
                onClick={() => dispatch(toggleFavorite(card))}
              >
                {isFav ? '♥ Favorited' : '♡ Favorite'}
              </button>
              <button
                className={`action-btn compare-btn ${isCompared ? 'active' : ''}`}
                onClick={() => dispatch(toggleCompare(card))}
                disabled={!isCompared && compareList.length >= 3}
              >
                {isCompared ? '⊖ Remove Compare' : '⊕ Compare'}
              </button>
            </div>
          </div>

          <div className="modal-right">
            <div className="modal-header-info">
              <h2 className="modal-name">{card.name}</h2>
              <div className="modal-tags">
                {card.types?.map((t) => (
                  <span key={t} className="tag" style={{ background: TYPE_COLORS[t] || '#888' }}>
                    {t}
                  </span>
                ))}
                {card.rarity && <span className="tag tag-rarity">{card.rarity}</span>}
              </div>
            </div>

            <div className="modal-stats">
              {card.hp && (
                <div className="stat-row">
                  <span className="stat-label">HP</span>
                  <span className="stat-value hp">{card.hp}</span>
                </div>
              )}
              {card.supertype && (
                <div className="stat-row">
                  <span className="stat-label">Supertype</span>
                  <span className="stat-value">{card.supertype}</span>
                </div>
              )}
              {card.subtypes?.length > 0 && (
                <div className="stat-row">
                  <span className="stat-label">Subtypes</span>
                  <span className="stat-value">{card.subtypes.join(', ')}</span>
                </div>
              )}
              {card.set && (
                <div className="stat-row">
                  <span className="stat-label">Set</span>
                  <span className="stat-value">{card.set.name}</span>
                </div>
              )}
              {card.number && (
                <div className="stat-row">
                  <span className="stat-label">Number</span>
                  <span className="stat-value">#{card.number}</span>
                </div>
              )}
              {card.artist && (
                <div className="stat-row">
                  <span className="stat-label">Artist</span>
                  <span className="stat-value">{card.artist}</span>
                </div>
              )}
            </div>

            {card.attacks?.length > 0 && (
              <div className="modal-section">
                <h3 className="section-title">Attacks</h3>
                {card.attacks.map((atk, i) => (
                  <div key={i} className="attack-row">
                    <div className="attack-header">
                      <span className="attack-name">{atk.name}</span>
                      {atk.damage && <span className="attack-damage">{atk.damage}</span>}
                    </div>
                    {atk.text && <p className="attack-text">{atk.text}</p>}
                  </div>
                ))}
              </div>
            )}

            {card.weaknesses?.length > 0 && (
              <div className="modal-section">
                <h3 className="section-title">Weaknesses</h3>
                <div className="weak-list">
                  {card.weaknesses.map((w, i) => (
                    <span key={i} className="weakness-badge" style={{ background: TYPE_COLORS[w.type] || '#888' }}>
                      {w.type} {w.value}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {card.tcgplayer?.prices && (
              <div className="modal-section">
                <h3 className="section-title">Market Prices</h3>
                <div className="price-grid">
                  {Object.entries(card.tcgplayer.prices).map(([variant, prices]) => (
                    <div key={variant} className="price-card">
                      <div className="price-variant">{variant}</div>
                      {prices.market && (
                        <div className="price-value">${prices.market.toFixed(2)}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
