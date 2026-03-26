'use client';

import { useEffect, useState } from 'react';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastItem {
  id: string;
  message: string;
  type: ToastType;
}

// ─── Event bus sederhana (tanpa library) ───────────────────────────────────
type Listener = (toast: ToastItem) => void;
const listeners: Listener[] = [];

export const toast = {
  success: (message: string) => emit({ id: uid(), message, type: 'success' }),
  error:   (message: string) => emit({ id: uid(), message, type: 'error' }),
  info:    (message: string) => emit({ id: uid(), message, type: 'info' }),
};

function emit(t: ToastItem) {
  listeners.forEach((fn) => fn(t));
}
function uid() {
  return Math.random().toString(36).slice(2);
}
export function subscribeToast(fn: Listener) {
  listeners.push(fn);
  return () => {
    const i = listeners.indexOf(fn);
    if (i > -1) listeners.splice(i, 1);
  };
}

// ─── Icon per tipe ─────────────────────────────────────────────────────────
const icons: Record<ToastType, React.ReactNode> = {
  success: <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />,
  error:   <XCircle    className="w-4 h-4 text-red-500   shrink-0" />,
  info:    <Info       className="w-4 h-4 text-blue-500  shrink-0" />,
};

const styles: Record<ToastType, string> = {
  success: 'border-green-200 bg-green-50  text-green-800',
  error:   'border-red-200   bg-red-50    text-red-800',
  info:    'border-blue-200  bg-blue-50   text-blue-800',
};

// ─── Komponen ToastContainer ───────────────────────────────────────────────
export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    const unsub = subscribeToast((t) => {
      setToasts((prev) => [...prev, t]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((x) => x.id !== t.id));
      }, 3500);
    });
    return unsub;
  }, []);

  


  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 w-80 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`flex items-start gap-3 px-4 py-3 rounded-xl border shadow-md text-sm pointer-events-auto
            animate-in slide-in-from-right-4 fade-in duration-200 ${styles[t.type]}`}
        >
          {icons[t.type]}
          <span className="flex-1">{t.message}</span>
          <button
            onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
            className="text-gray-400 hover:text-gray-600 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}