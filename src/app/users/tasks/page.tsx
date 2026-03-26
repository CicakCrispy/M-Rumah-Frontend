'use client';

import { tasksService } from '@/services';
import { TaskWithRelations } from "@shared/types";
import { formatDate } from '@/utils/format';
import { useEffect, useState } from 'react';
import { TaskStatus } from "@shared/types";

const STATUS_LABEL: Record<TaskStatus, string> = {
  [TaskStatus.PENDING]: 'Pending',
  [TaskStatus.PROCESS]: 'Sedang Berjalan',
  [TaskStatus.DONE]: 'Selesai',
  [TaskStatus.CANCEL]: 'Dibatalkan',
};

const STATUS_COLOR: Record<TaskStatus, string> = {
  [TaskStatus.PENDING]: 'bg-yellow-50 text-yellow-700',
  [TaskStatus.PROCESS]: 'bg-blue-50 text-blue-700',
  [TaskStatus.DONE]: 'bg-green-50 text-green-700',
  [TaskStatus.CANCEL]: 'bg-red-50 text-red-700',

};

const STATUS_OPTIONS: TaskStatus[] = [
  TaskStatus.PENDING,
  TaskStatus.PROCESS,
  TaskStatus.DONE,
  TaskStatus.CANCEL
];

export default function TasksPage() {
  const [tasks, setTasks] = useState<TaskWithRelations[]>([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, totalPages: 1 });
  const [page, setPage] = useState(1);
  type StatusFilter = TaskStatus | '';
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTasks = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await tasksService.getAll({
        page,
        limit: 10,
        ...(statusFilter && { status: statusFilter }),
      });
      setTasks(res.data.data);
      setMeta(res.data.meta);
    } catch {
      setError('Gagal memuat data tugas.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTasks(); }, [page, statusFilter]);

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin hapus tugas ini?')) return;
    await tasksService.remove(id);
    fetchTasks();
  };

  const handleStatusChange = async (id: string, status: TaskStatus) => {
    await tasksService.update(id, { status });
    fetchTasks();
  };

  return (
    
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Daftar Tugas</h1>
        <a
          href="/users/tasks/create"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
        >
          + Tambah Tugas
        </a>
      </div>

      {/* Filter status */}
      <div className="flex gap-2 mb-4">
        {(['', TaskStatus.PENDING, TaskStatus.PROCESS, TaskStatus.DONE, TaskStatus.CANCEL] as const).map((s) => (
          <button
            key={s}
            onClick={() => { setStatusFilter(s); setPage(1); }}
            className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${
              statusFilter === s
                ? 'bg-gray-800 text-white border-gray-800'
                : 'border-gray-200 hover:bg-gray-50'
            }`}
          >
            {s === '' ? 'Semua' : STATUS_LABEL[s]}
          </button>
        ))}
      </div>

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Judul</th>
              <th className="text-left px-4 py-3 font-medium">Status</th>
              <th className="text-left px-4 py-3 font-medium">Dibuat</th>
              <th className="text-right px-4 py-3 font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr><td colSpan={4} className="text-center py-10 text-gray-400">Memuat...</td></tr>
            ) : tasks.length === 0 ? (
              <tr><td colSpan={4} className="text-center py-10 text-gray-400">Belum ada tugas.</td></tr>
            ) : (
              tasks.map((t) => (
                <tr key={t.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{t.title}</td>
                  <td className="px-4 py-3">
                    <select
                      value={t.status}
                      onChange={(e) => handleStatusChange(t.id, e.target.value as TaskStatus)}
                      className={`text-xs px-2 py-1 rounded-full border-0 cursor-pointer font-medium ${STATUS_COLOR[t.status]}`}
                    >
                    {STATUS_OPTIONS.map((status) => (
                      <option key={status} value={status}>
                      {STATUS_LABEL[status]}
                      </option>
                    ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{formatDate(t.createdAt)}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex gap-2 justify-end">
                      <a
                        href={`/users/tasks/${t.id}`}
                        className="px-3 py-1 text-xs border rounded-lg hover:bg-gray-100"
                      >
                        Detail
                      </a>
                      <button
                        onClick={() => handleDelete(t.id)}
                        className="px-3 py-1 text-xs border border-red-200 text-red-600 rounded-lg hover:bg-red-50"
                      >
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {meta.totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 text-sm text-gray-500">
          <span>{meta.total} tugas · halaman {meta.page} dari {meta.totalPages}</span>
          <div className="flex gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-3 py-1 border rounded-lg disabled:opacity-40 hover:bg-gray-100"
            >← Prev</button>
            <button
              disabled={page >= meta.totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1 border rounded-lg disabled:opacity-40 hover:bg-gray-100"
            >Next →</button>
          </div>
        </div>
      )}
    </div>
  );
}
