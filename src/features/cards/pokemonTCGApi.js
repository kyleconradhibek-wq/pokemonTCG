import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const pokemonTCGApi = createApi({
  reducerPath: 'pokemonTCGApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://api.pokemontcg.io/v2/' }),
  endpoints: (builder) => ({
    getCards: builder.query({
      query: ({ page = 1, pageSize = 20, query = '', orderBy = '-set.releaseDate' }) => {
        const params = new URLSearchParams({
          page,
          pageSize,
          orderBy,
        });
        if (query) params.append('q', query);
        return `cards?${params.toString()}`;
      },
    }),
    getCardById: builder.query({
      query: (id) => `cards/${id}`,
    }),
    getSets: builder.query({
      query: () => 'sets?orderBy=-releaseDate&pageSize=50',
    }),
    getTypes: builder.query({
      query: () => 'types',
    }),
    getRarities: builder.query({
      query: () => 'rarities',
    }),
  }),
});

export const {
  useGetCardsQuery,
  useGetCardByIdQuery,
  useGetSetsQuery,
  useGetTypesQuery,
  useGetRaritiesQuery,
} = pokemonTCGApi;
