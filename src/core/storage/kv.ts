import { createMMKV, type MMKV } from 'react-native-mmkv';

interface KeyValueStore {
  getString: (key: string) => string | undefined;
  setString: (key: string, value: string) => void;
  getBoolean: (key: string) => boolean | undefined;
  setBoolean: (key: string, value: boolean) => void;
  remove: (key: string) => void;
}

const memoryFallback = new Map<string, string | boolean>();

let mmkvInstance: MMKV | null = null;

function getMMKV(): MMKV | null {
  if (mmkvInstance) {
    return mmkvInstance;
  }
  try {
    mmkvInstance = createMMKV({ id: 'dreams-academy-prefs' });
    return mmkvInstance;
  } catch {
    return null;
  }
}

export const kvStorage: KeyValueStore = {
  getString(key) {
    const store = getMMKV();
    if (store) {
      return store.getString(key);
    }
    const val = memoryFallback.get(key);
    return typeof val === 'string' ? val : undefined;
  },
  setString(key, value) {
    const store = getMMKV();
    if (store) {
      store.set(key, value);
      return;
    }
    memoryFallback.set(key, value);
  },
  getBoolean(key) {
    const store = getMMKV();
    if (store) {
      return store.getBoolean(key);
    }
    const val = memoryFallback.get(key);
    return typeof val === 'boolean' ? val : undefined;
  },
  setBoolean(key, value) {
    const store = getMMKV();
    if (store) {
      store.set(key, value);
      return;
    }
    memoryFallback.set(key, value);
  },
  remove(key) {
    const store = getMMKV();
    if (store) {
      store.remove(key);
      return;
    }
    memoryFallback.delete(key);
  },
};
