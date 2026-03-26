'use client';

import { useState } from 'react';
import { Save, Globe, Bell, Shield } from 'lucide-react';

interface SettingsForm {
  appName: string;
  appUrl: string;
  emailNotif: boolean;
  maintenanceMode: boolean;
  maxUploadMb: number;
}

export default function SettingPage() {
  const [form, setForm] = useState<SettingsForm>({
    appName: 'SAKAI',
    appUrl: 'https://sakai.app',
    emailNotif: true,
    maintenanceMode: false,
    maxUploadMb: 10,
  });
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : type === 'number' ? Number(value) : value,
    }));
    setSuccess('');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    // TODO: sambungkan ke endpoint settings jika tersedia di backend
    await new Promise((r) => setTimeout(r, 800));
    setSuccess('Pengaturan berhasil disimpan.');
    setSaving(false);
  };

  return (
    <div className="p-6 max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Pengaturan</h1>
        <p className="text-gray-500 text-sm mt-1">Konfigurasi sistem aplikasi</p>
      </div>

      <form onSubmit={handleSave} className="space-y-4">

        {/* General */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Globe className="w-4 h-4 text-gray-500" />
            <h2 className="font-semibold text-gray-900">Umum</h2>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Aplikasi</label>
            <input
              type="text"
              name="appName"
              value={form.appName}
              onChange={handleChange}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">URL Aplikasi</label>
            <input
              type="url"
              name="appUrl"
              value={form.appUrl}
              onChange={handleChange}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Max Upload (MB)</label>
            <input
              type="number"
              name="maxUploadMb"
              value={form.maxUploadMb}
              onChange={handleChange}
              min={1}
              max={100}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all"
            />
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <Bell className="w-4 h-4 text-gray-500" />
            <h2 className="font-semibold text-gray-900">Notifikasi</h2>
          </div>
          <label className="flex items-center justify-between cursor-pointer">
            <div>
              <p className="text-sm font-medium text-gray-700">Notifikasi Email</p>
              <p className="text-xs text-gray-400">Kirim email untuk aktivitas penting</p>
            </div>
            <div className="relative">
              <input
                type="checkbox"
                name="emailNotif"
                checked={form.emailNotif}
                onChange={handleChange}
                className="sr-only"
              />
              <div
                onClick={() => setForm((p) => ({ ...p, emailNotif: !p.emailNotif }))}
                className={`w-11 h-6 rounded-full transition-colors cursor-pointer ${
                  form.emailNotif ? 'bg-blue-500' : 'bg-gray-200'
                }`}
              >
                <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform mt-0.5 ml-0.5 ${
                  form.emailNotif ? 'translate-x-5' : 'translate-x-0'
                }`} />
              </div>
            </div>
          </label>
        </div>

        {/* Maintenance */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-gray-500" />
            <h2 className="font-semibold text-gray-900">Sistem</h2>
          </div>
          <label className="flex items-center justify-between cursor-pointer">
            <div>
              <p className="text-sm font-medium text-gray-700">Mode Maintenance</p>
              <p className="text-xs text-gray-400">Nonaktifkan akses publik sementara</p>
            </div>
            <div
              onClick={() => setForm((p) => ({ ...p, maintenanceMode: !p.maintenanceMode }))}
              className={`w-11 h-6 rounded-full transition-colors cursor-pointer ${
                form.maintenanceMode ? 'bg-red-500' : 'bg-gray-200'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform mt-0.5 ml-0.5 ${
                form.maintenanceMode ? 'translate-x-5' : 'translate-x-0'
              }`} />
            </div>
          </label>
          {form.maintenanceMode && (
            <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
              ⚠ Mode maintenance aktif — pengguna tidak dapat mengakses aplikasi.
            </p>
          )}
        </div>

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-600 text-sm rounded-xl px-4 py-3">
            {success}
          </div>
        )}

        <button
          type="submit"
          disabled={saving}
          className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Menyimpan...' : 'Simpan Pengaturan'}
        </button>
      </form>
    </div>
  );
}