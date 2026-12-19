import { StyleSheet, Text, TextInput, View } from 'react-native';

import { ActionButton } from '../../../shared/components/ActionButton';
import { useThemedStyles } from '../../../shared/hooks/useThemedStyles';
import type { AppColors } from '../../../shared/styles/colors';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';
import { padding } from '../../../shared/theme/tokens';
import { useSearchStore } from '../store/search.store';

type Props = { onSearch: (query: string) => void };

export function SearchForm({ onSearch }: Props) {
  const { colors } = useAppTheme();
  const styles = useThemedStyles(createStyles);
  const draft = useSearchStore(state => state.draft);
  const setDraft = useSearchStore(state => state.setDraft);

  const search = () => {
    const query = draft.trim();
    if (query) {
      onSearch(query);
    }
  };

  return (
    <View style={styles.form}>
      <Text style={styles.label}>REPOSITORY SEARCH</Text>
      <TextInput
        accessibilityLabel="Repository search"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        placeholder="Try react native, rust, design system..."
        placeholderTextColor={colors.muted}
        value={draft}
        onChangeText={setDraft}
        onSubmitEditing={search}
        style={styles.input}
      />
      <ActionButton
        label="Search repositories"
        onPress={search}
        disabled={!draft.trim()}
        style={styles.button}
      />
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    form: { width: '100%', marginTop: 48 },
    label: {
      color: colors.muted,
      fontSize: 11,
      letterSpacing: 1.5,
      fontWeight: '700',
      marginBottom: padding.md,
    },
    input: {
      color: colors.text,
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: 8,
      minHeight: 54,
      paddingHorizontal: padding.lg,
      fontSize: 15,
    },
    button: { marginTop: padding.lg },
  });
