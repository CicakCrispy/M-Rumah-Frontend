'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { housesService, usersService } from '@/services';
import { User } from '@/types';
import { Home, MapPin, FileText, User as UserIcon, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { toast } from '@/components/ui/toast';

export default function CreateHousePage() {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: '',
    address: '',
    note: '',
    responsibleId: '',
  });

  useEffect(() => {
    usersService.getAll({ page: 1, limit: 100 })
      .then((res) => setUsers(res.data.data))
      .catch(() => toast.error('Gagal memuat daftar pengguna.'));
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await housesService.create({
        name: form.name,
        address: form.address || undefined,
        note: form.note || undefined,
      });
      toast.success('Rumah berhasil ditambahkan.');
      router.push('/users/houses');
    } catch {
      toast.error('Gagal menambahkan rumah.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-6 max-w-lg space-y-6">

      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          href="/users/houses"
          className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tambah Rumah</h1>
          <p className="text-gray-500 text-sm mt-0.5">Isi detail rumah baru</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 space-y-4">

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nama Rumah <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <Home className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Contoh: Rumah Utama"
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Alamat</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Jl. Contoh No. 1, Kota"
              rows={2}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all resize-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Catatan</label>
          <div className="relative">
            <FileText className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <textarea
              name="note"
              value={form.note}
              onChange={handleChange}
              placeholder="Catatan tambahan..."
              rows={3}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all resize-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Penanggung Jawab</label>
          <div className="relative">
            <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              name="responsibleId"
              value={form.responsibleId}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all appearance-none bg-white"
            >
              <option value="">— Pilih pengguna —</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>{u.name} ({u.email})</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-2 pt-2">
          <Link
            href="/users/houses"
            className="flex-1 text-center px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
          >
            Batal
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? 'Menyimpan...' : 'Simpan'}
          </button>
        </div>
      </form>
    </div>
  );
}