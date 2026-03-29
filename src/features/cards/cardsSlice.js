import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  favorites: JSON.parse(localStorage.getItem('tcg_favorites') || '[]'),
  searchQuery: '',
  selectedType: '',
  selectedRarity: '',
  selectedSet: '',
  currentPage: 1,
  viewMode: 'grid', // 'grid' | 'list'
  compareList: [],
};

const cardsSlice = createSlice({
  name: 'cards',
  initialState,
  reducers: {
    toggleFavorite(state, action) {
      const card = action.payload;
      const idx = state.favorites.findIndex((f) => f.id === card.id);
      if (idx >= 0) {
        state.favorites.splice(idx, 1);
      } else {
        state.favorites.push(card);
      }
      localStorage.setItem('tcg_favorites', JSON.stringify(state.favorites));
    },
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
      state.currentPage = 1;
    },
    setSelectedType(state, action) {
      state.selectedType = action.payload;
      state.currentPage = 1;
    },
    setSelectedRarity(state, action) {
      state.selectedRarity = action.payload;
      state.currentPage = 1;
    },
    setSelectedSet(state, action) {
      state.selectedSet = action.payload;
      state.currentPage = 1;
    },
    setCurrentPage(state, action) {
      state.currentPage = action.payload;
    },
    setViewMode(state, action) {
      state.viewMode = action.payload;
    },
    toggleCompare(state, action) {
      const card = action.payload;
      const idx = state.compareList.findIndex((c) => c.id === card.id);
      if (idx >= 0) {
        state.compareList.splice(idx, 1);
      } else if (state.compareList.length < 3) {
        state.compareList.push(card);
      }
    },
    clearCompare(state) {
      state.compareList = [];
    },
  },
});

export const {
  toggleFavorite,
  setSearchQuery,
  setSelectedType,
  setSelectedRarity,
  setSelectedSet,
  setCurrentPage,
  setViewMode,
  toggleCompare,
  clearCompare,
} = cardsSlice.actions;

export default cardsSlice.reducer;
