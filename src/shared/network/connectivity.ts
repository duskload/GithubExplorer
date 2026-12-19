import NetInfo from '@react-native-community/netinfo';
import { AppState } from 'react-native';

import { onlineManager } from '@tanstack/react-query';

import type { NetInfoState } from '@react-native-community/netinfo';

type ConnectionState = Pick<
  NetInfoState,
  'isConnected' | 'isInternetReachable'
>;

export function isOffline(state: ConnectionState): boolean {
  return state.isConnected === false || state.isInternetReachable === false;
}

export async function refreshConnectivity(): Promise<void> {
  const state = await NetInfo.refresh();
  onlineManager.setOnline(!isOffline(state));
}

export function configureOnlineManager(): void {
  // React Query pauses requests while offline and resumes them after reconnecting.
  onlineManager.setEventListener(setOnline => {
    const unsubscribeNetInfo = NetInfo.addEventListener(state => {
      setOnline(!isOffline(state));
    });
    // iOS can miss network changes made while the app is in the background.
    const appStateSubscription = AppState.addEventListener('change', state => {
      if (state === 'active') {
        refreshConnectivity().catch(() => undefined);
      }
    });

    return () => {
      unsubscribeNetInfo();
      appStateSubscription.remove();
    };
  });
}
