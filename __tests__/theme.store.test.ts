import { createAsyncStorage } from '@react-native-async-storage/async-storage';
import { useThemeStore } from '../src/shared/theme/theme.store';

jest.mock('@react-native-async-storage/async-storage', () => {
  const values = new Map<string, string>();
  const storage = {
    getItem: jest.fn(async (key: string) => values.get(key) ?? null),
    setItem: jest.fn(async (key: string, value: string) => {
      values.set(key, value);
    }),
    removeItem: jest.fn(async (key: string) => {
      values.delete(key);
    }),
  };
  return { createAsyncStorage: jest.fn(() => storage) };
});

test('rehydrates a saved theme choice', async () => {
  const storage = createAsyncStorage('github-explorer-preferences');
  await useThemeStore.persist.rehydrate();
  useThemeStore.getState().setMode('dark');
  expect(await storage.getItem('theme')).toContain('"mode":"dark"');

  useThemeStore.getState().setMode('light');
  await storage.setItem('theme', JSON.stringify({ state: { mode: 'dark' }, version: 0 }));
  await useThemeStore.persist.rehydrate();

  expect(useThemeStore.getState().mode).toBe('dark');
  expect(useThemeStore.persist.hasHydrated()).toBe(true);
});

test('a failed storage read does not overwrite the saved theme', async () => {
  const storage = createAsyncStorage('github-explorer-preferences');
  useThemeStore.getState().setMode('light');
  const savedTheme = await storage.getItem('theme');

  (storage.getItem as jest.Mock).mockRejectedValueOnce(new Error('Storage unavailable'));
  await useThemeStore.persist.rehydrate();

  expect(await storage.getItem('theme')).toBe(savedTheme);
  expect(useThemeStore.getState().mode).toBe('light');
});
