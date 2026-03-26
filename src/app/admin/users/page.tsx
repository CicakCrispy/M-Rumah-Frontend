'use client';

import UserFormModal from '@/components/users/usefrommodal';
import { usersService } from '@/services';
import { User } from '@/types';
import { formatDate } from '@/utils/format';
import { useEffect, useState } from 'react';
import { toast } from '@/components/ui/toast';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, totalPages: 1 });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [open, setOpen] = useState(false);
const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await usersService.getAll({ page, limit: 10 });
      setUsers(res.data.data);
      setMeta(res.data.meta);
    } catch {
      toast.error('Gagal memuat data pengguna.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, [page]);

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin hapus pengguna ini?')) return;
    try {
      await usersService.remove(id);
      toast.success('User berhasil dihapus');
      fetchUsers();
    } catch {
      toast.error('Gagal menghapus user');
    }
  };

  const handleSubmit = async (data: any) => {
  try {
    if (selectedUser) {
      await usersService.update(selectedUser.id, data);
      toast.success('User berhasil diupdate');
    } else {
      await usersService.create(data);
      toast.success('User berhasil dibuat');
    }

    setOpen(false);
    fetchUsers();
  } catch {
    toast.error('Gagal menyimpan data');
    
};


  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold">Manajemen Pengguna</h1>
          <p className="text-sm text-gray-500 mt-1">Kelola semua akun pengguna</p>
        </div>
        <button
            onClick={() => {
                setSelectedUser(null);
                setOpen(true);
            }}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg">
          Tambah User
        </button>
      </div>

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Nama</th>
              <th className="text-left px-4 py-3 font-medium">Email</th>
              <th className="text-left px-4 py-3 font-medium">Bergabung</th>
              <th className="text-right px-4 py-3 font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr><td colSpan={4} className="text-center py-10 text-gray-400">Memuat...</td></tr>
            ) : users.length === 0 ? (
              <tr><td colSpan={4} className="text-center py-10 text-gray-400">Belum ada pengguna.</td></tr>
            ) : (
              users.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">
                        {u.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-medium">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{u.email}</td>
                  <td className="px-4 py-3 text-gray-500">{formatDate(u.createdAt)}</td>
                  <td className="px-4 py-3 text-right">
                      <button
                          onClick={() => {
                              setSelectedUser(u);
                              setOpen(true);
                          }}
                        className="px-3 py-1 text-xs border rounded-lg hover:bg-gray-100">
                        Edit
                      </button>
                    <button
                      onClick={() => handleDelete(u.id)}
                      className="px-3 py-1 text-xs border border-red-200 text-red-600 rounded-lg hover:bg-red-50"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {meta.totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 text-sm text-gray-500">
          <span>{meta.total} pengguna · halaman {meta.page} dari {meta.totalPages}</span>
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
        <UserFormModal
        open={open}
        onClose={() => setOpen(false)}
        initialData={selectedUser}
        onSubmit={handleSubmit}/>
    </div>
  );
  }
}