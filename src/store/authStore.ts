import { create } from "zustand";

type AuthState = {
  accessToken: string | null;
  remember: boolean;
  user: any | null;
  initialized: boolean;

  setAuth: (token: string, remember: boolean) => void;
  clearAuth: () => void;
  hydrate: () => void;
  fetchMe: () => Promise<boolean>;
};

const STORAGE_KEY = "accessToken";

function persistToken(token: string | null, remember: boolean) {
  if (!token) {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    return;
  }

  if (remember) {
    localStorage.setItem(STORAGE_KEY, token);
    sessionStorage.removeItem(STORAGE_KEY);
  } else {
    sessionStorage.setItem(STORAGE_KEY, token);
    localStorage.removeItem(STORAGE_KEY);
  }
}

function readToken(): string | null {
  return localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
}

export const useAuthStore = create<AuthState>((set, get) => ({
  accessToken: null,
  remember: false,
  user: null,
  initialized: false,

  setAuth: (token, remember) => {
    persistToken(token, remember);
    set({ accessToken: token, remember });
  },

  clearAuth: () => {
    persistToken(null, false);
    set({ accessToken: null, user: null });
  },

  hydrate: () => {
    const token = readToken();
    set({ accessToken: token, initialized: true });
  },

  fetchMe: async () => {
    const token = get().accessToken;
    if (!token) return false;

    try {
      const res = await fetch("https://dummyjson.com/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        get().clearAuth();
        return false;
      }

      const user = await res.json();
      set({ user });
      return true;
    } catch {
      return false;
    }
  },
}));
