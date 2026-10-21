import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Profile } from "../types/LoginResponse";

type State = {
  token: string | null;
  profile: Profile | null;
  isAuthenticated: boolean;
};

type Actions = {
  setToken: (token: string) => void;
  setProfile: (profile: Profile) => void;
  logout: () => void;
};

type AuthStore = State & Actions;

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      token: null,
      profile: null,
      isAuthenticated: false,
      setToken: (token: string) => set({ token, isAuthenticated: true }),
      setProfile: (profile: Profile) => set({ profile }),
      logout: () => {
        set({ token: null, profile: null, isAuthenticated: false });
      },
    }),
    {
      name: "auth-store",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
