'use client';

import { productsService } from '@/services';
import { useEffect, useState } from 'react';
import { ProductWithRelations } from "@shared/types";
import { QueryProductDto } from '@/types/dto/product.dto';

export default function ProductsPage() {
  const [products, setProducts] = useState<ProductWithRelations[]>([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, totalPages: 1 });
  const [query, setQuery] = useState<QueryProductDto>({ page: 1, limit: 10 });
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProducts = async (q: QueryProductDto) => {
    setLoading(true);
    setError('');
    try {
      const res = await productsService.getAll(q);
      setProducts(res.data.data);
      setMeta(res.data.meta);
    } catch {
      setError('Gagal memuat data produk.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(query);
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery((q) => ({ ...q, search, page: 1 }));
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin hapus produk ini?')) return;
    await productsService.remove(id);
    fetchProducts(query);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Daftar Produk</h1>
        <a
          href="/users/products/create"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
        >
          + Tambah Produk
        </a>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Cari kode atau nama produk..."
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

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Kode</th>
              <th className="text-left px-4 py-3 font-medium">Nama</th>
              <th className="text-left px-4 py-3 font-medium">Kategori</th>
              <th className="text-left px-4 py-3 font-medium">Satuan</th>
              <th className="text-right px-4 py-3 font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr>
                <td colSpan={5} className="text-center py-10 text-gray-400">Memuat...</td>
              </tr>
            ) : products.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-10 text-gray-400">Belum ada data produk.</td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-xs text-gray-600">{p.code}</td>
                  <td className="px-4 py-3 font-medium">{p.name}</td>
                  <td className="px-4 py-3">
                    <span className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded-full">
                      {p.category.name}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{p.unit.name}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex gap-2 justify-end">
                      <a
                        href={`/users/products/${p.id}`}
                        className="px-3 py-1 text-xs border rounded-lg hover:bg-gray-100"
                      >
                        Detail
                      </a>
                      <button
                        onClick={() => handleDelete(p.id)}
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
