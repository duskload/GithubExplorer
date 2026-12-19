import NetInfo from '@react-native-community/netinfo';
import { onlineManager } from '@tanstack/react-query';
import { AppState } from 'react-native';
import type { AppStateStatus } from 'react-native';

import {
  configureOnlineManager,
  isOffline,
} from '../src/shared/network/connectivity';

jest.mock('@react-native-community/netinfo', () => ({
  __esModule: true,
  default: { addEventListener: jest.fn(), refresh: jest.fn() },
}));

test('only reports offline when the connection or internet is known to be unavailable', () => {
  expect(isOffline({ isConnected: null, isInternetReachable: null })).toBe(
    false,
  );
  expect(isOffline({ isConnected: false, isInternetReachable: null })).toBe(
    true,
  );
  expect(isOffline({ isConnected: true, isInternetReachable: false })).toBe(
    true,
  );
  expect(isOffline({ isConnected: true, isInternetReachable: true })).toBe(
    false,
  );
});

test('pauses queries offline and resumes them after reconnecting', () => {
  let notify: ((state: Parameters<typeof isOffline>[0]) => void) | undefined;
  (NetInfo.addEventListener as jest.Mock).mockImplementation(listener => {
    notify = listener;
    return () => {};
  });

  configureOnlineManager();
  expect(notify).toBeDefined();

  notify?.({ isConnected: false, isInternetReachable: false });
  expect(onlineManager.isOnline()).toBe(false);

  notify?.({ isConnected: true, isInternetReachable: true });
  expect(onlineManager.isOnline()).toBe(true);

  onlineManager.setEventListener(() => () => {});
  onlineManager.setOnline(true);
});

test('refreshes connectivity when the app returns to the foreground', async () => {
  let onAppStateChange: ((state: AppStateStatus) => void) | undefined;
  const remove = jest.fn();
  const appStateListener = jest
    .spyOn(AppState, 'addEventListener')
    .mockImplementation((_event, listener) => {
      onAppStateChange = listener;
      return { remove };
    });
  (NetInfo.addEventListener as jest.Mock).mockReturnValue(jest.fn());
  (NetInfo.refresh as jest.Mock).mockResolvedValue({
    isConnected: true,
    isInternetReachable: true,
  });

  configureOnlineManager();
  onlineManager.setOnline(false);
  onAppStateChange?.('active');
  await Promise.resolve();

  expect(NetInfo.refresh).toHaveBeenCalledTimes(1);
  expect(onlineManager.isOnline()).toBe(true);

  onlineManager.setEventListener(() => () => {});
  onlineManager.setOnline(true);
  expect(remove).toHaveBeenCalled();
  appStateListener.mockRestore();
});
