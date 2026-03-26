import { api } from "@/lib/api";

export const authService = {
  signIn: async (data: any) => {
    return api.post("/auth/login", data);
  },

  signUp: async (data: any) => {
    return api.post("/auth/register", data);
  },

  signOut: async () => {
    return api.post("/auth/logout");
  },

  refresh: async () => {
    return api.post("/auth/refresh");
  },
};