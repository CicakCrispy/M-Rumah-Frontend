'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/services';
import { SignInDto, SignUpDto } from '@/types';
import Cookies from 'js-cookie';


export function useAuth() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const signIn = async (dto: SignInDto) => {
  setLoading(true);
  setError('');
  try {
    const res = await authService.signIn(dto);
    // Simpan role dari response backend ke cookie
    const token = res.data?.accessToken;
    Cookies.set('accessToken', token, { expires: 7 }); 
    const role = res.data?.user?.role ?? 'user';
    Cookies.set('role', role, { expires: 7 });

    // Redirect berdasarkan role
    if (role === 'admin') {
      router.push('/admin/dashboard');
    } else {
      router.push('/users/dashboard');
    }
  } catch (err: unknown) {
    const msg = (err as { response?: { data?: { message?: string } } })
      ?.response?.data?.message;
    setError(msg || 'Email atau password salah.');
  } finally {
    setLoading(false);
  }
}

  const signUp = async (dto: SignUpDto) => {
    setLoading(true);
    setError('');
    try {
      await authService.signUp(dto);
      router.push('/users/dashboard');
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })
        ?.response?.data?.message;
      setError(msg || 'Gagal membuat akun. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

const signOut = async () => {
  try {
    await authService.signOut();
  } finally {
    Cookies.remove('role');
    Cookies.remove('accessToken');
    router.push('/public/auth');
  }
};

  return { signIn, signUp, signOut, loading, error, setError };
}