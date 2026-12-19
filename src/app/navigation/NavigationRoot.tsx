import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { SearchScreen } from '../../features/search/screens/SearchScreen';
import { SearchResultsScreen } from '../../features/search-results/screens/SearchResultsScreen';
import { RepositoryDetailsScreen } from '../../features/repository-details/screens/RepositoryDetailsScreen';
import { useAppTheme } from '../../shared/theme/ThemeProvider';
import { screenTypes } from './types';

import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function NavigationRoot() {
  const { colors, isDark } = useAppTheme();
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        headerBackButtonDisplayMode: 'minimal',
        contentStyle: { backgroundColor: colors.background },
        statusBarStyle: isDark ? 'light' : 'dark',
      }}
    >
      <Stack.Screen
        name={screenTypes.search}
        component={SearchScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={screenTypes.searchResults}
        component={SearchResultsScreen}
        options={{ title: 'Results' }}
      />
      <Stack.Screen
        name={screenTypes.repositoryDetails}
        component={RepositoryDetailsScreen}
        options={{ title: 'Repository' }}
      />
    </Stack.Navigator>
  );
}
