import axios from 'axios';
import { useAuthStore } from '@/store/auth.store';

export const http = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

// 🔐 REQUEST INTERCEPTOR
http.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// 🔄 RESPONSE INTERCEPTOR
http.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;

    // handle refresh token
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // contoh refresh token
        const res = await axios.post('/auth/refresh');
        const newToken = res.data.accessToken;

        useAuthStore.getState().setToken(newToken);

        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return http(originalRequest);
      } catch (err) {
        useAuthStore.getState().logout();
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);;