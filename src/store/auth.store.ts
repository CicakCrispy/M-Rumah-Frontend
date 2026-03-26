import { create } from "zustand";
import Cookies from "js-cookie";

type AuthState = {
  user: any;
  accessToken: string | null;
  setAuth: (data: any) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,

  setAuth: ({ user, accessToken }) => {
    Cookies.set("accessToken", accessToken); 
    set({ user, accessToken });
  },

  logout: () => {
    Cookies.remove("accessToken");
    set({ user: null, accessToken: null });
  },
}));