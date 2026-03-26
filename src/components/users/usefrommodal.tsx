'use client';

import { useState, useEffect } from 'react';
import { CreateUserDto, UpdateUserDto, User } from '@/types';


type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateUserDto | UpdateUserDto) => void;
  initialData?: User | null;
};

export default function UserFormModal({
  open,
  onClose,
  onSubmit,
  initialData,
}: Props) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const isEdit = !!initialData;

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setEmail(initialData.email);
    } else {
      setName('');
      setEmail('');
      setPassword('');
    }
  }, [initialData]);
  if (!open) return null;
  
    const handleSubmit = async () => {
    if (!name.trim() || !email.trim()) return;
    if (!isEdit && !password.trim()) return;

    setLoading(true);
    try {
    if (isEdit) {
        await onSubmit({ name, email });
    } else {
        await onSubmit({ name, email, password });
    }
    onClose();
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-full max-w-md space-y-4">
        <h2 className="text-lg font-semibold">
          {isEdit ? 'Edit User' : 'Tambah User'}
        </h2>

        <input
          className="w-full border p-2 rounded"
          placeholder="Nama"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="w-full border p-2 rounded"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {!isEdit && (
          <input
            type="password"
            className="w-full border p-2 rounded"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        )}

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-3 py-1 border rounded"
          >
            Batal
          </button>

          <button
            onClick={handleSubmit}
            disabled={!name || !email || (!isEdit && !password)}
            className="px-4 py-1 bg-blue-600 text-white rounded disabled:opacity-50"
          >
            {loading
                ? "Menyimpan..."
                : isEdit
                ? "Update"
                : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
}