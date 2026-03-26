'use client';

import { useEffect, useState } from 'react';
import { ClipboardList, CheckCircle, Clock, Wallet } from 'lucide-react';
import { tasksService, budgetsService, usersService } from '@/services';
import { formatRupiah, formatDate } from '@/utils/format';
import { Budget, Task, TaskStatus, User } from '@/types';

const taskStatusColor: Record<TaskStatus, string> = {
  PENDING: 'bg-yellow-100 text-yellow-700',
  PROCESS: 'bg-blue-100 text-blue-700',
  DONE: 'bg-green-100 text-green-700',
  CANCEL: 'bg-gray-100 text-gray-500',
};

const taskStatusLabel: Record<TaskStatus, string> = {
  PENDING: 'Pending',
  PROCESS: 'Diproses',
  DONE: 'Selesai',
  CANCEL: 'Dibatalkan',
};

export default function UserDashboard() {
  const [me, setMe] = useState<User | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  type TaskMeta = {
  total: number;
  done: number;
  pending: number;
  inProgress: number;
};

const [taskMeta, setTaskMeta] = useState<TaskMeta>({
  total: 0,
  done: 0,
  pending: 0,
  inProgress: 0,
});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      setError('');
      try {
        const [meRes, allTasksRes, doneRes, pendingRes, inProgressRes, budgetsRes] = await Promise.all([
          usersService.getMe(),
          tasksService.getAll({ page: 1, limit: 5 }),
          tasksService.getAll({ status: 'DONE', page: 1, limit: 1 }),
          tasksService.getAll({ status: 'PENDING', page: 1, limit: 1 }),
          tasksService.getAll({ status: 'PROCESS', page: 1, limit: 1 }),
          budgetsService.getAll({ page: 1, limit: 5 }),
        ]);

        setMe(meRes.data);
        setTasks(allTasksRes.data.data);
        setBudgets(budgetsRes.data.data);
        setTaskMeta({
          total: allTasksRes.data.meta.total,
          done: doneRes.data.meta.total,
          pending: pendingRes.data.meta.total,
          inProgress: inProgressRes.data.meta.total,
        });
      } catch (err: any) {
          setError(err?.response?.data?.message || 'Gagal memuat data dashboard.');
        } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  const totalBudget = budgets.reduce((sum, b) => sum + Number(b.totalBudget ?? 0),0);

  const statCards = [
    { label: 'Total Tugas', value: taskMeta.total, icon: ClipboardList, color: 'bg-blue-100 text-blue-600' },
    { label: 'Selesai', value: taskMeta.done, icon: CheckCircle, color: 'bg-green-100 text-green-600' },
    { label: 'Pending', value: taskMeta.pending, icon: Clock, color: 'bg-yellow-100 text-yellow-600' },
    { label: 'Total Anggaran', value: formatRupiah(totalBudget), icon: Wallet, color: 'bg-purple-100 text-purple-600' },
  ];

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="h-8 bg-gray-200 rounded w-64 animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-28 bg-gray-100 rounded-xl animate-pulse" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="h-64 bg-gray-100 rounded-xl animate-pulse" />
          <div className="h-64 bg-gray-100 rounded-xl animate-pulse" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Selamat datang, {me?.name ?? '—'} 👋
        </h1>
        <p className="text-gray-500 text-sm mt-1">Berikut ringkasan aktivitas kamu.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-500 text-sm">{stat.label}</span>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Profile Card */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">Profil Saya</h3>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-3">
              <span className="text-2xl font-bold text-blue-600">
                {me?.name?.charAt(0).toUpperCase() ?? '?'}
              </span>
            </div>
            <p className="font-semibold text-gray-900">{me?.name ?? '—'}</p>
            <p className="text-gray-500 text-sm">{me?.email ?? '—'}</p>
          </div>
          <div className="mt-4 space-y-2 text-sm border-t border-gray-50 pt-4">
            <div className="flex justify-between text-gray-500">
              <span>Bergabung</span>
              <span className="text-gray-900 font-medium">
                {me ? formatDate(me.createdAt) : '—'}
              </span>
            </div>
          </div>
        </div>

        {/* Recent Tasks */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden lg:col-span-2">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Tugas Terbaru</h3>
          </div>
          {tasks.length === 0 ? (
            <div className="px-5 py-8 text-center text-gray-400 text-sm">Belum ada tugas.</div>
          ) : (
            <ul className="divide-y divide-gray-50">
              {tasks.map((task) => (
                <li key={task.id} className="px-5 py-3 flex items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 truncate">{task.title}</p>
                    {task.description && (
                      <p className="text-xs text-gray-400 truncate">{task.description}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${taskStatusColor[task.status] ?? 'bg-gray-100 text-gray-500' }`}>
                      {taskStatusLabel[task.status] ?? task.status}
                    </span>
                    <span className="text-xs text-gray-400">{formatDate(task.createdAt)}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

      </div>

      {/* Recent Budgets */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Anggaran Terbaru</h3>
        </div>
        {budgets.length === 0 ? (
          <div className="px-5 py-8 text-center text-gray-400 text-sm">Belum ada anggaran.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-500">
                <tr>
                  <th className="text-left px-5 py-3 font-medium">No. Dokumen</th>
                  <th className="text-left px-5 py-3 font-medium">Tanggal</th>
                  <th className="text-left px-5 py-3 font-medium">Jumlah Item</th>
                  <th className="text-right px-5 py-3 font-medium">Total Anggaran</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {budgets.map((budget) => (
                  <tr key={budget.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3 font-medium text-gray-900">{budget.documentNo}</td>
                    <td className="px-5 py-3 text-gray-500">{formatDate(budget.date)}</td>
                    <td className="px-5 py-3 text-gray-500">{budget.items?.length ?? 0} item</td>
                    <td className="px-5 py-3 text-right font-semibold text-gray-900">
                      {formatRupiah(Number(budget.totalBudget ?? 0))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}