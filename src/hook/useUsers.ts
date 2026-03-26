'use client';

import { useState, useEffect, useCallback } from 'react';
import { usersService } from '@/services';
import { PaginationMeta } from '@/types';
import { User } from '@/types/user';
import { CreateUserDto, UpdateUserDto } from '@/types/dto/user.dto';





export function useUsers(initialPage = 1, limit = 10) {
  // ================= STATE =================
  const [users, setUsers] = useState<User[]>([]);
  const [meta, setMeta] = useState<PaginationMeta>({
    total: 0,
    page: initialPage,
    totalPages: 1,
    limit,
  });

  const [page, setPage] = useState(initialPage);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ================= FETCH =================
  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await usersService.getAll({ page, limit });
      setUsers(res.data.data);
      setMeta(res.data.meta);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Gagal memuat data pengguna.');
    } finally {
      setLoading(false);
    }
  }, [page, limit]);

  // ================= EFFECT =================
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // ================= ACTIONS =================

  const create = async (dto: CreateUserDto) => {
    try {
      await usersService.create(dto);
      fetchUsers();
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Gagal menambah user');
    }
  };

  const update = async (id: string, dto: UpdateUserDto) => {
    try {
      await usersService.update(id, dto);
      fetchUsers();
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Gagal update user');
    }
  };

  const remove = async (id: string) => {
    const prev = users;

    // optimistic update
    setUsers((u) => u.filter((x) => x.id !== id));

    try {
      await usersService.remove(id);
    } catch (err: any) {
      setUsers(prev); // rollback
      setError(err?.response?.data?.message || 'Gagal hapus user');
    }
  };

  // ================= RETURN =================
  return {
    users,
    meta,
    page,
    setPage,
    loading,
    error,

    refetch: fetchUsers,
    create,
    update,
    remove,
  };
}