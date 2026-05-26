import { create } from "zustand";

type User = {
  id: string;
  fullName: string;
  email: string;
  role: string;
  subscriptionPlan: string;
};

type AuthStore = {
  token: string | null;
  user: User | null;
  setAuth: (token: string, user: User) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthStore>((set) => ({
  token:
    typeof window !== "undefined"
      ? localStorage.getItem("influence_token")
      : null,

  user: null,

  setAuth: (token, user) => {
    localStorage.setItem("influence_token", token);
    set({ token, user });
  },

  logout: () => {
    localStorage.removeItem("influence_token");
    set({ token: null, user: null });
  },
}));