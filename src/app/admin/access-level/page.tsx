'use client';

import { accessLevelService } from '@/services';
import { AccessLevel, CreateAccessLevelDto } from '@/types';
import { useEffect, useState } from 'react';

export default function AccessLevelPage() {
  const [levels, setLevels] = useState<AccessLevel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formName, setFormName] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchLevels = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await accessLevelService.getAll();
      setLevels(res.data);
    } catch {
      setError('Gagal memuat data access level.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchLevels(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;
    setSaving(true);
    try {
      const dto: CreateAccessLevelDto = { name: formName };
      await accessLevelService.create(dto);
      setFormName('');
      setShowForm(false);
      fetchLevels();
    } catch {
      setError('Gagal membuat access level.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin hapus access level ini?')) return;
    await accessLevelService.remove(id);
    fetchLevels();
  };

  const handleSyncPermissions = async (id: string, currentKeys: string[]) => {
    const input = prompt(
      'Masukkan menu keys (pisahkan dengan koma):\n\nContoh: dashboard,users,products',
      currentKeys.join(',')
    );
    if (input === null) return;
    const menuKeys = input.split(',').map((k) => k.trim()).filter(Boolean);
    await accessLevelService.syncPermissions(id, menuKeys);
    fetchLevels();
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold">Access Level</h1>
          <p className="text-sm text-gray-500 mt-1">Kelola role dan permission menu</p>
        </div>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
        >
          + Tambah Level
        </button>
      </div>

      {/* Form tambah */}
      {showForm && (
        <form onSubmit={handleCreate} className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex gap-3 items-end">
          <div className="flex-1">
            <label className="text-xs font-medium text-gray-600 block mb-1">Nama Access Level</label>
            <input
              type="text"
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              placeholder="contoh: Admin, Supervisor, Staff"
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
          </div>
          <button
            type="submit"
            disabled={saving}
            className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {saving ? 'Menyimpan...' : 'Simpan'}
          </button>
          <button
            type="button"
            onClick={() => setShowForm(false)}
            className="px-4 py-2 border text-sm rounded-lg hover:bg-white"
          >
            Batal
          </button>
        </form>
      )}

      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      {loading ? (
        <p className="text-gray-400 text-sm">Memuat...</p>
      ) : levels.length === 0 ? (
        <div className="bg-white border rounded-xl p-12 text-center text-gray-400">
          <p>Belum ada access level.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {levels.map((level) => (
            <div key={level.id} className="bg-white rounded-xl border p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-gray-800">{level.name}</h3>
                  <p className="text-xs text-gray-400 mt-0.5">{level.permissions.length} permission</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      handleSyncPermissions(level.id, level.permissions.map((p) => p.menuKey))
                    }
                    className="px-3 py-1.5 text-xs border rounded-lg hover:bg-gray-50"
                  >
                    Edit Permission
                  </button>
                  <button
                    onClick={() => handleDelete(level.id)}
                    className="px-3 py-1.5 text-xs border border-red-200 text-red-600 rounded-lg hover:bg-red-50"
                  >
                    Hapus
                  </button>
                </div>
              </div>
              {level.permissions.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {level.permissions.map((p) => (
                    <span
                      key={p.id}
                      className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full font-mono"
                    >
                      {p.menuKey}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
