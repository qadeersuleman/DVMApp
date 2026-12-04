import { create } from 'zustand';
import { kvStorage } from '../storage/kv';
import type { ThemeMode } from '../theme/tokens';

export type AppSession =
  | { kind: 'guest'; startedAt: string }
  | { kind: 'authenticated'; userId: string }
  | null;

export type AccessMode =
  | { kind: 'guest' }
  | { kind: 'authenticated'; userId: string };

export interface GuestQuizAttempt {
  id: string;
  quizId: string;
  quizTitle: string;
  score: number;
  totalQuestions: number;
  completedAt: string;
  isLocalOnly: true;
}

interface AppState {
  themeMode: ThemeMode;
  hasCompletedOnboarding: boolean;
  session: AppSession;
  preferredLanguage: 'en' | 'sd';
  guestBookmarks: string[];
  guestQuizAttempts: GuestQuizAttempt[];
  isOfflineSimulated: boolean;

  setThemeMode: (mode: ThemeMode) => void;
  completeOnboarding: () => void;
  enterAsGuest: () => void;
  signIn: (userId: string) => void;
  signOut: () => void;
  setPreferredLanguage: (lang: 'en' | 'sd') => void;
  toggleGuestBookmark: (itemId: string) => void;
  addGuestQuizAttempt: (attempt: Omit<GuestQuizAttempt, 'isLocalOnly'>) => void;
  clearGuestLocalData: () => void;
  setOfflineSimulated: (offline: boolean) => void;
}

const KEYS = {
  THEME_MODE: 'dreams.themeMode',
  ONBOARDING_DONE: 'dreams.onboardingDone',
  PREFERRED_LANG: 'dreams.preferredLang',
} as const;

function readInitialThemeMode(): ThemeMode {
  const saved = kvStorage.getString(KEYS.THEME_MODE);
  if (saved === 'light' || saved === 'dark' || saved === 'system') {
    return saved;
  }
  return 'light';
}

function readInitialOnboarding(): boolean {
  return kvStorage.getBoolean(KEYS.ONBOARDING_DONE) ?? false;
}

function readInitialLanguage(): 'en' | 'sd' {
  const saved = kvStorage.getString(KEYS.PREFERRED_LANG);
  return saved === 'sd' ? 'sd' : 'en';
}

export const useAppStore = create<AppState>((set, get) => ({
  themeMode: readInitialThemeMode(),
  hasCompletedOnboarding: readInitialOnboarding(),
  session: null,
  preferredLanguage: readInitialLanguage(),
  guestBookmarks: [],
  guestQuizAttempts: [],
  isOfflineSimulated: false,

  setThemeMode: mode => {
    kvStorage.setString(KEYS.THEME_MODE, mode);
    set({ themeMode: mode });
  },

  completeOnboarding: () => {
    kvStorage.setBoolean(KEYS.ONBOARDING_DONE, true);
    set({ hasCompletedOnboarding: true });
  },

  enterAsGuest: () => {
    set({
      session: {
        kind: 'guest',
        startedAt: new Date().toISOString(),
      },
    });
  },

  signIn: userId => {
    set({
      session: {
        kind: 'authenticated',
        userId,
      },
    });
  },

  signOut: () => {
    set({
      session: null,
      guestBookmarks: [],
      guestQuizAttempts: [],
    });
  },

  setPreferredLanguage: lang => {
    kvStorage.setString(KEYS.PREFERRED_LANG, lang);
    set({ preferredLanguage: lang });
  },

  toggleGuestBookmark: itemId => {
    const current = get().guestBookmarks;
    const exists = current.includes(itemId);
    set({
      guestBookmarks: exists
        ? current.filter(id => id !== itemId)
        : [itemId, ...current],
    });
  },

  addGuestQuizAttempt: attempt => {
    set(state => ({
      guestQuizAttempts: [
        { ...attempt, isLocalOnly: true },
        ...state.guestQuizAttempts,
      ],
    }));
  },

  clearGuestLocalData: () => {
    set({
      guestBookmarks: [],
      guestQuizAttempts: [],
    });
  },

  setOfflineSimulated: offline => {
    set({ isOfflineSimulated: offline });
  },
}));

export function getAccessMode(session: AppSession): AccessMode {
  if (session?.kind === 'authenticated') {
    return { kind: 'authenticated', userId: session.userId };
  }
  return { kind: 'guest' };
}
