import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setSelectedType,
  setSelectedRarity,
  setSelectedSet,
} from '../features/cards/cardsSlice';
import { useGetTypesQuery, useGetRaritiesQuery, useGetSetsQuery } from '../features/cards/pokemonTCGApi';

export default function Filters() {
  const dispatch = useDispatch();
  const { selectedType, selectedRarity, selectedSet } = useSelector((s) => s.cards);
  const { data: typesData } = useGetTypesQuery();
  const { data: raritiesData } = useGetRaritiesQuery();
  const { data: setsData } = useGetSetsQuery();

  return (
    <div className="filters-bar">
      <select
        value={selectedType}
        onChange={(e) => dispatch(setSelectedType(e.target.value))}
        className="filter-select"
      >
        <option value="">All Types</option>
        {typesData?.data?.map((t) => (
          <option key={t} value={t}>{t}</option>
        ))}
      </select>

      <select
        value={selectedRarity}
        onChange={(e) => dispatch(setSelectedRarity(e.target.value))}
        className="filter-select"
      >
        <option value="">All Rarities</option>
        {raritiesData?.data?.map((r) => (
          <option key={r} value={r}>{r}</option>
        ))}
      </select>

      <select
        value={selectedSet}
        onChange={(e) => dispatch(setSelectedSet(e.target.value))}
        className="filter-select"
      >
        <option value="">All Sets</option>
        {setsData?.data?.map((s) => (
          <option key={s.id} value={s.id}>{s.name}</option>
        ))}
      </select>
    </div>
  );
}
