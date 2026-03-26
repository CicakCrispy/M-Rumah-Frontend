'use client';

import { useState, useEffect, useCallback } from 'react';
import { housesService } from '@/services';
import { House, CreateHouseDto, QueryHouseDto } from '@/types';

export function useHouses(initialQuery: QueryHouseDto = {}) {
  const [houses, setHouses] = useState<House[]>([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, totalPages: 1, limit: 10 });
  const [query, setQuery] = useState<QueryHouseDto>({ page: 1, limit: 10, ...initialQuery });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchHouses = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await housesService.getAll(query);
      setHouses(res.data.data);
      setMeta(res.data.meta);
    } catch {
      setError('Gagal memuat data rumah.');
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => { fetchHouses(); }, [fetchHouses]);

  const create = async (dto: CreateHouseDto) => {
    const res = await housesService.create(dto);
    fetchHouses();
    return res.data;
  };

  const update = async (id: string, dto: Partial<CreateHouseDto>) => {
    await housesService.update(id, dto);
    fetchHouses();
  };

  const remove = async (id: string) => {
    await housesService.remove(id);
    fetchHouses();
  };

  return { houses, meta, query, setQuery, loading, error, create, update, remove, refetch: fetchHouses };
}