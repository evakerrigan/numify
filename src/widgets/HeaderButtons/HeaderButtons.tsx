import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useShallow } from 'zustand/react/shallow';
import { useGameStore } from '@/entities/game';
import { DocIcon, RefreshIcon } from '@/shared/assets/icons';
import { useTranslation } from '@/shared/i18n';
import { colors, radii } from '@/shared/styles';

export const HeaderButtons = () => {
  const insets = useSafeAreaInsets();
  const { openInstructionModal, resetGame } = useGameStore(
    useShallow((s) => ({
      openInstructionModal: s.openInstructionModal,
      resetGame: s.resetGame,
    }))
  );
  const { language, toggleLanguage, t } = useTranslation();

  return (
    <View style={[styles.header, { top: insets.top + 10 }]}>
      <Pressable
        onPress={toggleLanguage}
        accessibilityRole="button"
        accessibilityLabel={t.header.switchLanguageAriaLabel}
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
      >
        <Text style={styles.langText}>{language.toUpperCase()}</Text>
      </Pressable>
      <Pressable
        onPress={openInstructionModal}
        accessibilityRole="button"
        accessibilityLabel={t.header.instructionAriaLabel}
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
      >
        <DocIcon size={24} color={colors.primary} />
      </Pressable>
      <Pressable
        onPress={resetGame}
        accessibilityRole="button"
        accessibilityLabel={t.header.resetAriaLabel}
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
      >
        <RefreshIcon size={24} color={colors.primary} />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    position: 'absolute',
    right: 10,
    flexDirection: 'row',
    zIndex: 100,
  },
  button: {
    width: 36,
    height: 36,
    borderRadius: radii.sm,
    marginLeft: 6,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  buttonPressed: {
    backgroundColor: colors.primaryHover,
  },
  langText: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
    color: colors.primary,
  },
});
