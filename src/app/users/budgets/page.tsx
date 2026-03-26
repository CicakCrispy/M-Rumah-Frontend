'use client';

import { budgetsService } from '@/services';
import { Budget, QueryBudgetDto } from '@/types';
import { formatDate, formatRupiah } from '@/utils/format';
import { useEffect, useState } from 'react';


export default function BudgetsPage() {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, totalPages: 1 });
  const [query, setQuery] = useState<QueryBudgetDto>({ page: 1, limit: 10 });
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBudgets = async (q: QueryBudgetDto) => {
    setLoading(true);
    setError('');
    try {
      const res = await budgetsService.getAll(q);
      setBudgets(res.data.data);
      setMeta(res.data.meta);
    } catch {
      setError('Gagal memuat data anggaran.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBudgets(query); }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery((q) => ({ ...q, documentNo: search, page: 1 }));
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin hapus anggaran ini?')) return;
    await budgetsService.remove(id);
    fetchBudgets(query);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Daftar Anggaran</h1>
        <a
          href="/users/budgets/create"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
        >
          + Buat Anggaran
        </a>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Cari nomor dokumen..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm w-72 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button type="submit" className="px-4 py-2 bg-gray-800 text-white text-sm rounded-lg hover:bg-gray-700">
          Cari
        </button>
      </form>

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="text-left px-4 py-3 font-medium">No. Dokumen</th>
              <th className="text-left px-4 py-3 font-medium">Tanggal</th>
              <th className="text-left px-4 py-3 font-medium">Total Anggaran</th>
              <th className="text-left px-4 py-3 font-medium">Item</th>
              <th className="text-left px-4 py-3 font-medium">Catatan</th>
              <th className="text-right px-4 py-3 font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr><td colSpan={6} className="text-center py-10 text-gray-400">Memuat...</td></tr>
            ) : budgets.length === 0 ? (
              <tr><td colSpan={6} className="text-center py-10 text-gray-400">Belum ada data anggaran.</td></tr>
            ) : (
              budgets.map((b) => (
                <tr key={b.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-xs font-medium">{b.documentNo}</td>
                  <td className="px-4 py-3 text-gray-500">{formatDate(b.date)}</td>
                  <td className="px-4 py-3 font-medium text-green-700">
                    {b.totalBudget != null ? formatRupiah(b.totalBudget) : '-'}
                  </td>
                  <td className="px-4 py-3">
                    <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">
                      {b.items?.length ?? 0} item
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-400 text-xs max-w-40 truncate">
                    {b.note ?? '-'}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex gap-2 justify-end">
                      <a
                        href={`/users/budgets/${b.id}`}
                        className="px-3 py-1 text-xs border rounded-lg hover:bg-gray-100"
                      >
                        Detail
                      </a>
                      <button
                        onClick={() => handleDelete(b.id)}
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
          <span>{meta.total} data · halaman {meta.page} dari {meta.totalPages}</span>
          <div className="flex gap-2">
            <button
              disabled={meta.page <= 1}
              onClick={() => setQuery((q) => ({ ...q, page: q.page! - 1 }))}
              className="px-3 py-1 border rounded-lg disabled:opacity-40 hover:bg-gray-100"
            >← Prev</button>
            <button
              disabled={meta.page >= meta.totalPages}
              onClick={() => setQuery((q) => ({ ...q, page: q.page! + 1 }))}
              className="px-3 py-1 border rounded-lg disabled:opacity-40 hover:bg-gray-100"
            >Next →</button>
          </div>
        </div>
      )}
    </div>
  );
}
