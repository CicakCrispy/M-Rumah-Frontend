'use client';

import { useEffect } from "react";
import Cookies from "js-cookie";
import { useAuthStore } from "@/store/auth.store";

export const useAuthInit = () => {
  const setAuth = useAuthStore((s) => s.setAuth);

  useEffect(() => {
    const token = Cookies.get("accessToken");

    if (token) {
      setAuth({ user: null, accessToken: token });
    }
  }, []);
};