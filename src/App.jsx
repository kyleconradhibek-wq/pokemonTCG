import React, { useState, useCallback, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setSearchQuery,
  setCurrentPage,
  setViewMode,
  toggleFavorite,
  toggleCompare,
} from './features/cards/cardsSlice';
import { useGetCardsQuery } from './features/cards/pokemonTCGApi';
import CardModal from './components/CardModal';
import ComparePanel from './components/ComparePanel';
import Filters from './components/Filters';
import './App.css';

const PAGE_SIZE = 20;

const TYPE_COLORS = {
  Fire: '#FF6B35', Water: '#4CC9F0', Grass: '#57CC99',
  Lightning: '#FFD60A', Psychic: '#C77DFF', Fighting: '#E07A5F',
  Darkness: '#333366', Metal: '#B8C0CC', Dragon: '#7400B8',
  Fairy: '#FF85A1', Colorless: '#ADB5BD',
};

function buildQuery({ searchQuery, selectedType, selectedRarity, selectedSet }) {
  const parts = [];
  if (searchQuery) parts.push(`name:"${searchQuery}*"`);
  if (selectedType) parts.push(`types:${selectedType}`);
  if (selectedRarity) parts.push(`rarity:"${selectedRarity}"`);
  if (selectedSet) parts.push(`set.id:${selectedSet}`);
  return parts.join(' ');
}

export default function App() {
  const dispatch = useDispatch();
  const { searchQuery, selectedType, selectedRarity, selectedSet, currentPage, viewMode, favorites, compareList } =
    useSelector((s) => s.cards);
  const [activeTab, setActiveTab] = useState('browse'); // 'browse' | 'favorites'
  const [selectedCard, setSelectedCard] = useState(null);
  const [localSearch, setLocalSearch] = useState('');
  const searchTimeout = useRef(null);

  const query = buildQuery({ searchQuery, selectedType, selectedRarity, selectedSet });

  const { data, isLoading, isFetching, isError } = useGetCardsQuery(
    { page: currentPage, pageSize: PAGE_SIZE, query },
    { skip: activeTab === 'favorites' }
  );

  const handleSearch = (e) => {
    const val = e.target.value;
    setLocalSearch(val);
    clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => dispatch(setSearchQuery(val)), 400);
  };

  const totalPages = data ? Math.ceil(data.totalCount / PAGE_SIZE) : 1;

  const displayCards = activeTab === 'favorites' ? favorites : (data?.data || []);

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="logo-area">
            <div className="logo-icon">◈</div>
            <div>
              <div className="logo-title">PokéDex TCG</div>
              <div className="logo-sub">Card Collection Explorer</div>
            </div>
          </div>

          <div className="search-wrap">
            <input
              className="search-input"
              type="text"
              placeholder="Search Pokémon cards..."
              value={localSearch}
              onChange={handleSearch}
            />
            <span className="search-icon">⌕</span>
          </div>

          <div className="header-controls">
            <button
              className={`view-toggle ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => dispatch(setViewMode('grid'))}
              title="Grid View"
            >⊞</button>
            <button
              className={`view-toggle ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => dispatch(setViewMode('list'))}
              title="List View"
            >≡</button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <nav className="tab-bar">
        <button
          className={`tab-btn ${activeTab === 'browse' ? 'active' : ''}`}
          onClick={() => setActiveTab('browse')}
        >
          Browse Cards
        </button>
        <button
          className={`tab-btn ${activeTab === 'favorites' ? 'active' : ''}`}
          onClick={() => setActiveTab('favorites')}
        >
          ♥ Favorites {favorites.length > 0 && <span className="badge">{favorites.length}</span>}
        </button>
        {compareList.length > 0 && (
          <div className="compare-indicator">
            ⚡ {compareList.length} card{compareList.length > 1 ? 's' : ''} to compare
          </div>
        )}
      </nav>

      <main className="main-content">
        {/* Filters (only on browse) */}
        {activeTab === 'browse' && <Filters />}

        {/* Results info */}
        {activeTab === 'browse' && data && (
          <div className="results-info">
            <span>{data.totalCount.toLocaleString()} cards found</span>
            {isFetching && <span className="fetching-badge">Loading…</span>}
          </div>
        )}

        {/* Loading state */}
        {isLoading && (
          <div className="loading-screen">
            <div className="pokeball-loader">
              <div className="ball-top"></div>
              <div className="ball-middle"></div>
              <div className="ball-bottom"></div>
            </div>
            <p>Loading cards...</p>
          </div>
        )}

        {/* Error state */}
        {isError && (
          <div className="error-state">
            <div className="error-icon">⚠</div>
            <p>Failed to load cards. Please try again.</p>
          </div>
        )}

        {/* Empty favorites */}
        {activeTab === 'favorites' && favorites.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">♡</div>
            <p>No favorites yet. Browse cards and heart the ones you love!</p>
          </div>
        )}

        {/* Card Grid */}
        {!isLoading && !isError && displayCards.length > 0 && (
          <div className={`cards-container ${viewMode === 'list' ? 'list-view' : 'grid-view'}`}>
            {displayCards.map((card) => {
              const mainType = card.types?.[0] || 'Colorless';
              const typeColor = TYPE_COLORS[mainType] || '#ADB5BD';
              const isFav = favorites.some((f) => f.id === card.id);
              const isCompared = compareList.some((c) => c.id === card.id);

              return (
                <div
                  key={card.id}
                  className={`card-item ${viewMode}`}
                  style={{ '--type-color': typeColor }}
                  onClick={() => setSelectedCard(card)}
                >
                  <div className="card-img-wrap">
                    <img
                      src={card.images?.small}
                      alt={card.name}
                      loading="lazy"
                    />
                    <div className="card-overlay">
                      <span className="view-label">View Card</span>
                    </div>
                  </div>
                  <div className="card-info">
                    <div className="card-name">{card.name}</div>
                    <div className="card-meta">
                      {card.types?.map((t) => (
                        <span key={t} className="type-dot" style={{ background: TYPE_COLORS[t] || '#888' }} title={t} />
                      ))}
                      {card.hp && <span className="card-hp">HP {card.hp}</span>}
                    </div>
                    {card.rarity && <div className="card-rarity">{card.rarity}</div>}
                  </div>
                  <div className="card-quick-actions" onClick={(e) => e.stopPropagation()}>
                    <button
                      className={`quick-btn ${isFav ? 'fav-active' : ''}`}
                      onClick={() => dispatch(toggleFavorite(card))}
                      title={isFav ? 'Remove favorite' : 'Add favorite'}
                    >
                      {isFav ? '♥' : '♡'}
                    </button>
                    <button
                      className={`quick-btn ${isCompared ? 'compare-active' : ''}`}
                      onClick={() => dispatch(toggleCompare(card))}
                      disabled={!isCompared && compareList.length >= 3}
                      title="Compare"
                    >
                      ⊕
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {activeTab === 'browse' && totalPages > 1 && !isLoading && (
          <div className="pagination">
            <button
              className="page-btn"
              disabled={currentPage === 1}
              onClick={() => dispatch(setCurrentPage(1))}
            >«</button>
            <button
              className="page-btn"
              disabled={currentPage === 1}
              onClick={() => dispatch(setCurrentPage(currentPage - 1))}
            >‹</button>

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const start = Math.max(1, Math.min(currentPage - 2, totalPages - 4));
              const p = start + i;
              return (
                <button
                  key={p}
                  className={`page-btn num ${p === currentPage ? 'current' : ''}`}
                  onClick={() => dispatch(setCurrentPage(p))}
                >
                  {p}
                </button>
              );
            })}

            <button
              className="page-btn"
              disabled={currentPage === totalPages}
              onClick={() => dispatch(setCurrentPage(currentPage + 1))}
            >›</button>
            <button
              className="page-btn"
              disabled={currentPage === totalPages}
              onClick={() => dispatch(setCurrentPage(totalPages))}
            >»</button>

            <span className="page-info">Page {currentPage} of {totalPages}</span>
          </div>
        )}
      </main>

      {/* Compare Panel */}
      <ComparePanel />

      {/* Card Modal */}
      {selectedCard && (
        <CardModal card={selectedCard} onClose={() => setSelectedCard(null)} />
      )}
    </div>
  );
}
