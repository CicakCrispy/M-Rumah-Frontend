'use client';

import { useEffect, useState } from 'react';
import { Users, Home, ShoppingCart, ClipboardList, DollarSign} from 'lucide-react';
import {usersService,housesService,productsService,tasksService,budgetsService} from '@/services';
import { formatRupiah, formatDate } from '@/utils/format';
import { Budget, Task, TaskStatus, User } from '@/types';


interface DashboardStats {
  totalUsers: number;
  totalHouses: number;
  totalProducts: number;
  totalTasks: number;
  totalBudget: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalHouses: 0,
    totalProducts: 0,
    totalTasks: 0,
    totalBudget: 0,
  });
  const [recentUsers, setRecentUsers] = useState<User[]>([]);
  const [recentTasks, setRecentTasks] = useState<Task[]>([]);
  const [recentBudgets, setRecentBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      setError('');
      try {
        const [usersRes, housesRes, productsRes, tasksRes, budgetsRes] = await Promise.all([
          usersService.getAll({ page: 1, limit: 5 }),
          housesService.getAll({ page: 1, limit: 1 }),
          productsService.getAll({ page: 1, limit: 1 }),
          tasksService.getAll({ page: 1, limit: 5 }),
          budgetsService.getAll({ page: 1, limit: 5 }),
        ]);

        const budgetList = budgetsRes.data.data;
        const totalBudget = budgetList.reduce(
        (sum: number, b: Budget) => sum + Number(b.totalBudget ?? 0),0);

        setStats({
          totalUsers: usersRes.data.meta.total,
          totalHouses: housesRes.data.meta.total,
          totalProducts: productsRes.data.meta.total,
          totalTasks: tasksRes.data.meta.total,
          totalBudget,
        });

        setRecentUsers(usersRes.data.data);
        setRecentTasks(tasksRes.data.data);
        setRecentBudgets(budgetList);
      } catch (err: any) {
        setError(err?.response?.data?.message || 'Gagal memuat data dashboard.');
      }finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  const statCards = [
    { label: 'Total Pengguna', value: stats.totalUsers, icon: Users, color: 'bg-blue-100 text-blue-600' },
    { label: 'Total Rumah', value: stats.totalHouses, icon: Home, color: 'bg-cyan-100 text-cyan-600' },
    { label: 'Total Produk', value: stats.totalProducts, icon: ShoppingCart, color: 'bg-purple-100 text-purple-600' },
    { label: 'Total Tugas', value: stats.totalTasks, icon: ClipboardList, color: 'bg-orange-100 text-orange-600' },
    { label: 'Total Anggaran', value: formatRupiah(stats.totalBudget), icon: DollarSign, color: 'bg-green-100 text-green-600' },
  ];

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

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="h-8 bg-gray-200 rounded w-48 animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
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
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Ringkasan data seluruh sistem</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Recent Users */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Pengguna Terbaru</h3>
          </div>
          {recentUsers.length === 0 ? (
            <div className="px-5 py-8 text-center text-gray-400 text-sm">Belum ada pengguna.</div>
          ) : (
            <ul className="divide-y divide-gray-50">
              {recentUsers.map((user) => (
                <li key={user.id} className="px-5 py-3 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                    <span className="text-blue-600 text-sm font-semibold">
                      {user.name?.charAt(0).toUpperCase()?? '?'}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                    <p className="text-xs text-gray-400 truncate">{user.email}</p>
                  </div>
                  <span className="ml-auto text-xs text-gray-400 shrink-0">
                    {formatDate(user.createdAt)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Recent Tasks */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Tugas Terbaru</h3>
          </div>
          {recentTasks.length === 0 ? (
            <div className="px-5 py-8 text-center text-gray-400 text-sm">Belum ada tugas.</div>
          ) : (
            <ul className="divide-y divide-gray-50">
              {recentTasks.map((task) => (
                <li key={task.id} className="px-5 py-3 flex items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 truncate">{task.title}</p>
                    {task.description && (
                      <p className="text-xs text-gray-400 truncate">{task.description}</p>
                    )}
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full shrink-0 ${taskStatusColor[task.status as TaskStatus] ?? 'bg-gray-100 text-gray-500' }`}>
                    {taskStatusLabel[task.status]?? task.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Recent Budgets */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden lg:col-span-2">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Anggaran Terbaru</h3>
          </div>
          {recentBudgets.length === 0 ? (
            <div className="px-5 py-8 text-center text-gray-400 text-sm">Belum ada anggaran.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-500">
                  <tr>
                    <th className="text-left px-5 py-3 font-medium">No. Dokumen</th>
                    <th className="text-left px-5 py-3 font-medium">Tanggal</th>
                    <th className="text-left px-5 py-3 font-medium">Total Item</th>
                    <th className="text-right px-5 py-3 font-medium">Total Anggaran</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {recentBudgets.map((budget) => (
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
    </div>
  );
}