import Link from 'next/link';
import { Zap } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="text-center max-w-md space-y-6">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-500 rounded-2xl shadow-lg">
          <Zap className="w-7 h-7 text-white" />
        </div>
        <div>
          <h1 className="text-7xl font-bold text-blue-500">404</h1>
          <h2 className="text-xl font-bold text-gray-900 mt-2">Halaman Tidak Ditemukan</h2>
          <p className="text-gray-500 text-sm mt-2">
            Halaman yang kamu cari tidak ada atau sudah dipindahkan.
          </p>
        </div>
        <div className="flex gap-3 justify-center">
          <Link
            href="/users/dashboard"
            className="px-5 py-2.5 bg-blue-500 text-white text-sm font-medium rounded-xl hover:bg-blue-600 transition-colors"
          >
            Ke Dashboard
          </Link>
          <Link
            href="/public/landing"
            className="px-5 py-2.5 bg-white text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50 border border-gray-200 transition-colors"
          >
            Ke Landing Page
          </Link>
        </div>
      </div>
    </div>
  );
}