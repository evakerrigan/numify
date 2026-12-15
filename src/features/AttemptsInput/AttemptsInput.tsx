import { useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';
import { useShallow } from 'zustand/react/shallow';
import { useGameStore } from '@/entities/game';
import { colors, radii, typography } from '@/shared/styles';

interface AttemptsInputProps {
  isMobile?: boolean;
}

export const AttemptsInput = ({ isMobile = false }: AttemptsInputProps) => {
  const { attemptsCount, setAttemptsCount, isGameStarted } = useGameStore(
    useShallow((s) => ({
      attemptsCount: s.attemptsCount,
      setAttemptsCount: s.setAttemptsCount,
      isGameStarted: s.isGameStarted,
    }))
  );
  const [isFocused, setIsFocused] = useState(false);

  const handleChangeText = (text: string) => {
    const digitsOnly = text.replace(/[^\d]/g, '');
    const parsed = parseInt(digitsOnly, 10) || 0;
    setAttemptsCount(parsed);
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (!attemptsCount) {
      setAttemptsCount(0);
    }
  };

  return (
    <TextInput
      keyboardType="number-pad"
      maxLength={3}
      editable={!isGameStarted}
      value={attemptsCount > 0 ? String(attemptsCount) : ''}
      onChangeText={handleChangeText}
      onFocus={() => setIsFocused(true)}
      onBlur={handleBlur}
      selectTextOnFocus
      style={[
        styles.input,
        isMobile ? styles.mobileInput : styles.desktopInput,
        isMobile && isFocused && styles.mobileInputFocused,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    fontFamily: typography.fontFamilyBase,
    backgroundColor: colors.footerBg,
    color: colors.primary,
    textAlign: 'center',
  },
  desktopInput: {
    height: 50,
    width: 50,
    fontSize: typography.fontSizeLg,
    borderBottomWidth: 1,
    borderBottomColor: '#aaaaaa',
  },
  mobileInput: {
    height: 36,
    width: 80,
    paddingVertical: 0,
    fontSize: 24,
    borderBottomWidth: 1,
    borderBottomColor: colors.primary,
    borderRadius: radii.md,
  },
  mobileInputFocused: {
    borderBottomWidth: 2,
  },
});
