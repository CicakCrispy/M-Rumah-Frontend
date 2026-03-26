'use client';

import { useState, useEffect, useCallback } from 'react';
import { budgetsService } from '@/services';
import { Budget, CreateBudgetDto, QueryBudgetDto } from '@/types';

export function useBudgets(initialQuery: QueryBudgetDto = {}) {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, totalPages: 1, limit: 10 });
  const [query, setQuery] = useState<QueryBudgetDto>({ page: 1, limit: 10, ...initialQuery });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBudgets = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await budgetsService.getAll(query);
      setBudgets(res.data.data);
      setMeta(res.data.meta);
    } catch {
      setError('Gagal memuat data anggaran.');
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => { fetchBudgets(); }, [fetchBudgets]);

  const create = async (dto: CreateBudgetDto) => {
    await budgetsService.create(dto);
    fetchBudgets();
  };

  const update = async (id: string, dto: Partial<CreateBudgetDto>) => {
    await budgetsService.update(id, dto);
    fetchBudgets();
  };

  const remove = async (id: string) => {
    await budgetsService.remove(id);
    fetchBudgets();
  };

  const updateUsedAmount = async (budgetId: string, itemId: string, usedAmount: number) => {
    await budgetsService.updateUsedAmount(budgetId, itemId, usedAmount);
    fetchBudgets();
  };

  return {
    budgets, meta, query, setQuery, loading, error,
    create, update, remove, updateUsedAmount, refetch: fetchBudgets,
  };
}