import { configureStore } from '@reduxjs/toolkit';
import { pokemonTCGApi } from '../features/cards/pokemonTCGApi';
import cardsReducer from '../features/cards/cardsSlice';

export const store = configureStore({
  reducer: {
    [pokemonTCGApi.reducerPath]: pokemonTCGApi.reducer,
    cards: cardsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(pokemonTCGApi.middleware),
});
