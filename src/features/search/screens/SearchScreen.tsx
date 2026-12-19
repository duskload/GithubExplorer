import { useCallback } from 'react';
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { ActionButton } from '../../../shared/components/ActionButton';
import { useThemedStyles } from '../../../shared/hooks/useThemedStyles';

import type { AppColors } from '../../../shared/styles/colors';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';
import type { RootStackParamList } from '../../../app/navigation/types';
import { useSearchStore } from '../store/search.store';
import { screenTypes } from '../../../app/navigation/types';
import { padding } from '../../../shared/theme/tokens';
import { isIOS } from '../../../shared/utils/platform';

type Props = NativeStackScreenProps<RootStackParamList, 'Search'>;

export function SearchScreen({ navigation }: Props) {
  const { colors, mode, setMode } = useAppTheme();

  const styles = useThemedStyles(createStyles);

  const draft = useSearchStore(state => state.draft);
  const setDraft = useSearchStore(state => state.setDraft);

  const search = useCallback(() => {
    const query = draft.trim();
    if (!query) {
      return;
    }
    Keyboard.dismiss();
    navigation.navigate(screenTypes.searchResults, { query });
  }, [draft, navigation]);

  const chooseTheme = useCallback(() => {
    Alert.alert('Appearance', 'Choose how the app looks.', [
      { text: 'System', onPress: () => setMode(null) },
      { text: 'Light', onPress: () => setMode('light') },
      { text: 'Dark', onPress: () => setMode('dark') },
    ], { cancelable: true });
  }, [setMode]);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.topBar}>
        <Text style={styles.eyebrow}>GITHUB EXPLORER</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Appearance: ${mode ?? 'system'}`}
          accessibilityHint="Choose system, light, or dark appearance"
          onPress={chooseTheme}
          style={styles.modeButton}
        >
          <Text style={styles.modeLabel}>
            {mode === null ? '◐ System' : mode === 'dark' ? '☾ Dark' : '☀ Light'}
          </Text>
        </Pressable>
      </View>
      <KeyboardAvoidingView
        style={styles.body}
        behavior={isIOS ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.centeredContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.searchContent}>
            <Text style={styles.title}>
              Find your next{'\n'} project.
            </Text>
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
            <Text style={styles.hint}>
              Explore code, stars, languages and project activity.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
      paddingHorizontal: padding.xl,
    },
    topBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingTop: padding.lg,
    },
    eyebrow: {
      color: colors.accent,
      fontSize: 12,
      fontWeight: '800',
      letterSpacing: 2,
      flexShrink: 1,
    },
    modeButton: {
      backgroundColor: colors.elevated,
      borderRadius: 12,
      paddingHorizontal: padding.md,
      paddingVertical: padding.sm,
      marginLeft: padding.sm,
    },
    modeLabel: { color: colors.text, fontSize: 13, fontWeight: '700' },
    body: { flex: 1 },
    centeredContent: {
      flexGrow: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: padding.xxl,
    },
    searchContent: { width: '100%', maxWidth: 520, alignItems: 'center' },
    title: {
      color: colors.text,
      fontSize: 38,
      lineHeight: 46,
      fontWeight: '800',
      letterSpacing: -1,
      textAlign: 'center',
    },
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
      borderRadius: 14,
      minHeight: 54,
      paddingHorizontal: padding.lg,
      fontSize: 15,
    },
    button: { marginTop: padding.lg },
    hint: {
      color: colors.muted,
      fontSize: 13,
      lineHeight: 19,
      textAlign: 'center',
      marginTop: padding.xl,
    },
  });
