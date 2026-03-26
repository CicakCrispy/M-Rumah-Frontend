'use client';

import { housesService } from '@/services';
import { useEffect, useState } from 'react';
import { HouseWithRelations } from "@shared/types";
import { QueryHouseDto } from '@/types/dto/house.dto';

export default function HousesPage() {
  const [houses, setHouses] = useState<HouseWithRelations[]>([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, totalPages: 1 });
  const [query, setQuery] = useState<QueryHouseDto>({ page: 1, limit: 10 });
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchHouses = async (q: QueryHouseDto) => {
    setLoading(true);
    setError('');
    try {
      const res = await housesService.getAll(q);
      setHouses(res.data.data);
      setMeta(res.data.meta);
    } catch {
      setError('Gagal memuat data rumah.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHouses(query);
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery((q) => ({ ...q, search, page: 1 }));
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin hapus rumah ini?')) return;
    await housesService.remove(id);
    fetchHouses(query);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Daftar Rumah</h1>
        <a
          href="/users/houses/create"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
        >
          + Tambah Rumah
        </a>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Cari nama atau alamat..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm w-72 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-gray-800 text-white text-sm rounded-lg hover:bg-gray-700"
        >
          Cari
        </button>
      </form>

      {/* Error */}
      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      {/* Table */}
      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Nama</th>
              <th className="text-left px-4 py-3 font-medium">Alamat</th>
              <th className="text-left px-4 py-3 font-medium">Penanggung Jawab</th>
              <th className="text-left px-4 py-3 font-medium">Foto</th>
              <th className="text-right px-4 py-3 font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr>
                <td colSpan={5} className="text-center py-10 text-gray-400">
                  Memuat...
                </td>
              </tr>
            ) : houses.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-10 text-gray-400">
                  Belum ada data rumah.
                </td>
              </tr>
            ) : (
              houses.map((house) => (
                <tr key={house.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{house.name}</td>
                  <td className="px-4 py-3 text-gray-500">{house.address ?? '-'}</td>
                  <td className="px-4 py-3 text-gray-500">
                    {house.responsible?.name ?? '-'}
                  </td>
                  <td className="px-4 py-3 text-gray-500">{house.photos.length} foto</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex gap-2 justify-end">
                      <a
                        href={`/users/houses/${house.id}`}
                        className="px-3 py-1 text-xs border rounded-lg hover:bg-gray-100"
                      >
                        Detail
                      </a>
                      <button
                        onClick={() => handleDelete(house.id)}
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

      {/* Pagination */}
      {meta.totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 text-sm text-gray-500">
          <span>
            {meta.total} data · halaman {meta.page} dari {meta.totalPages}
          </span>
          <div className="flex gap-2">
            <button
              disabled={meta.page <= 1}
              onClick={() => setQuery((q) => ({ ...q, page: q.page! - 1 }))}
              className="px-3 py-1 border rounded-lg disabled:opacity-40 hover:bg-gray-100"
            >
              ← Prev
            </button>
            <button
              disabled={meta.page >= meta.totalPages}
              onClick={() => setQuery((q) => ({ ...q, page: q.page! + 1 }))}
              className="px-3 py-1 border rounded-lg disabled:opacity-40 hover:bg-gray-100"
            >
              Next →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
