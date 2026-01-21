import { create } from "zustand";

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isAuth: false,

  login: (user, token) =>
    set({ user, token, isAuth: true }),

  logout: () =>
    set({ user: null, token: null, isAuth: false }),
}));
