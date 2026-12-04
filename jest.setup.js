jest.mock('react-native-mmkv', () => {
  const store = new Map();
  return {
    createMMKV: () => ({
      getString: key => {
        const v = store.get(key);
        return typeof v === 'string' ? v : undefined;
      },
      set: (key, value) => {
        store.set(key, value);
      },
      getBoolean: key => {
        const v = store.get(key);
        return typeof v === 'boolean' ? v : undefined;
      },
      remove: key => {
        store.delete(key);
      },
    }),
  };
});

jest.mock('react-native-reanimated', () => {
  const View = require('react-native').View;
  return {
    __esModule: true,
    default: {
      createAnimatedComponent: Component => Component,
      View,
    },
    useSharedValue: initial => ({ value: initial }),
    useAnimatedStyle: updater => updater(),
    withTiming: value => value,
    withSpring: value => value,
    withRepeat: value => value,
    withSequence: value => value,
  };
});
