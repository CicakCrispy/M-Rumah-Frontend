'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth.store";

export function useAuthAction() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const logoutStore = useAuthStore((s) => s.logout);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const signIn = async (dto: any) => {
    setLoading(true);
    setError("");

    try {
      const res = await authService.signIn(dto);

      const { accessToken, user } = res.data.data;

      setAuth({ user, accessToken });

      if (user.role === "admin") {
        router.push("/admin/dashboard");
      } else {
        router.push("/users/dashboard");
      }

    } catch (err: any) {
      setError(err?.response?.data?.message || "Login gagal");
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      await authService.signOut();
    } finally {
      logoutStore();
      router.push("/public/auth");
    }
  };

  return { signIn, signOut, loading, error, setError };
}