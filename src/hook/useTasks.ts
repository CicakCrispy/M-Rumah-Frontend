'use client';

import { useState, useEffect, useCallback } from 'react';
import { tasksService } from '@/services';
import { TaskStatus } from "@shared/types";
import { TaskWithRelations } from "@shared/types";
import { CreateTaskDto } from '@/types';



interface UseTasksParams {
  status?: TaskStatus;
  page?: number;
  limit?: number;
}

export function useTasks(params: UseTasksParams = {}) {
  const [tasks, setTasks] = useState<TaskWithRelations[]>([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, totalPages: 1, limit: 10 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(params.page ?? 1);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await tasksService.getAll({ ...params, page, limit: params.limit ?? 10 });
      setTasks(res.data.data);
      setMeta(res.data.meta);
    } catch {
      setError('Gagal memuat data tugas.');
    } finally {
      setLoading(false);
    }
  }, [page, params.status]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const create = async (dto: CreateTaskDto) => {
    await tasksService.create(dto);
    fetchTasks();
  };

  const update = async (id: string, dto: Partial<CreateTaskDto>) => {
    await tasksService.update(id, dto);
    fetchTasks();
  };

  const remove = async (id: string) => {
    await tasksService.remove(id);
    fetchTasks();
  };

  return { tasks, meta, page, setPage, loading, error, create, update, remove, refetch: fetchTasks };
}