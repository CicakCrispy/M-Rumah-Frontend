'use client';

import { useState, useEffect, useCallback } from 'react';
import { accessLevelService } from '@/services';
import { AccessLevel, CreateAccessLevelDto } from '@/types';

export function useAccessLevel() {
  const [levels, setLevels] = useState<AccessLevel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchLevels = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await accessLevelService.getAll();
      setLevels(res.data);
    } catch {
      setError('Gagal memuat data access level.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchLevels(); }, [fetchLevels]);

  const create = async (dto: CreateAccessLevelDto) => {
    await accessLevelService.create(dto);
    fetchLevels();
  };

  const update = async (id: string, dto: Partial<CreateAccessLevelDto>) => {
    await accessLevelService.update(id, dto);
    fetchLevels();
  };

  const remove = async (id: string) => {
    await accessLevelService.remove(id);
    fetchLevels();
  };

  const syncPermissions = async (id: string, menuKeys: string[]) => {
    await accessLevelService.syncPermissions(id, menuKeys);
    fetchLevels();
  };

  return { levels, loading, error, create, update, remove, syncPermissions, refetch: fetchLevels };
}