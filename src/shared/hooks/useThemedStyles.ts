import { useMemo } from 'react';

import type { AppColors } from '../styles/colors';
import { useAppTheme } from '../theme/ThemeProvider';

// Keep the factory outside the component so styles only change with the palette.
export function useThemedStyles<T>(factory: (colors: AppColors) => T): T {
  const { colors } = useAppTheme();
  return useMemo(() => factory(colors), [factory, colors]);
}
