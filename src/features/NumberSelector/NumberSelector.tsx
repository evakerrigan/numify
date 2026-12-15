import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useShallow } from 'zustand/react/shallow';
import { useGameStore } from '@/entities/game';
import { useTranslation } from '@/shared/i18n';
import { colors, radii, spacing } from '@/shared/styles';

interface NumberSelectorProps {
  isMobile?: boolean;
}

const RANGE_PRESETS = [
  { label: '1–10', min: 1, max: 10 },
  { label: '1–20', min: 1, max: 20 },
  { label: '1–50', min: 1, max: 50 },
  { label: '1–100', min: 1, max: 100 },
  { label: '1–1000', min: 1, max: 1000 },
];

const NUMBERS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export const NumberSelector = ({ isMobile = false }: NumberSelectorProps) => {
  const {
    operation,
    selectionMode,
    setSelectionMode,
    rangeMin,
    rangeMax,
    setRange,
    selectedNumbers,
    addSelectedNumber,
    removeSelectedNumber,
    selectAllNumbers,
    clearSelectedNumbers,
    isGameStarted,
    generateNewProblem,
  } = useGameStore(
    useShallow((s) => ({
      operation: s.operation,
      selectionMode: s.selectionMode,
      setSelectionMode: s.setSelectionMode,
      rangeMin: s.rangeMin,
      rangeMax: s.rangeMax,
      setRange: s.setRange,
      selectedNumbers: s.selectedNumbers,
      addSelectedNumber: s.addSelectedNumber,
      removeSelectedNumber: s.removeSelectedNumber,
      selectAllNumbers: s.selectAllNumbers,
      clearSelectedNumbers: s.clearSelectedNumbers,
      isGameStarted: s.isGameStarted,
      generateNewProblem: s.generateNewProblem,
    }))
  );
  const { t } = useTranslation();

  const handleNumberClick = (num: number) => {
    if (isGameStarted) return;
    if (operation === 'divide' && num === 0) return;

    if (selectedNumbers.includes(num)) {
      removeSelectedNumber(num);
    } else {
      addSelectedNumber(num);
    }
    generateNewProblem();
  };

  const handleSelectAll = () => {
    if (isGameStarted) return;
    clearSelectedNumbers();
    selectAllNumbers();
    generateNewProblem();
  };

  return (
    <View style={[styles.wrapper, isMobile && styles.mobileWrapper]}>
      <View style={styles.modeTabs}>
        <Pressable
          disabled={isGameStarted}
          onPress={() => setSelectionMode('numbers')}
          accessibilityRole="tab"
          accessibilityState={{
            selected: selectionMode === 'numbers',
            disabled: isGameStarted,
          }}
          style={({ pressed }) => [
            styles.modeTab,
            selectionMode === 'numbers' && styles.activeTab,
            pressed && !isGameStarted && styles.pressedItem,
            isGameStarted && styles.disabledTab,
          ]}
        >
          <Text
            style={[
              styles.modeTabText,
              selectionMode === 'numbers' && styles.activeTabText,
            ]}
          >
            {t.numberSelector.tabNumbers}
          </Text>
        </Pressable>
        <Pressable
          disabled={isGameStarted}
          onPress={() => setSelectionMode('range')}
          accessibilityRole="tab"
          accessibilityState={{
            selected: selectionMode === 'range',
            disabled: isGameStarted,
          }}
          style={({ pressed }) => [
            styles.modeTab,
            selectionMode === 'range' && styles.activeTab,
            pressed && !isGameStarted && styles.pressedItem,
            isGameStarted && styles.disabledTab,
          ]}
        >
          <Text
            style={[
              styles.modeTabText,
              selectionMode === 'range' && styles.activeTabText,
            ]}
          >
            {t.numberSelector.tabRange}
          </Text>
        </Pressable>
      </View>

      {selectionMode === 'numbers' ? (
        <View
          style={[
            styles.list,
            isMobile ? styles.mobileList : styles.desktopList,
          ]}
        >
          {NUMBERS.map((num) => {
            const isZeroDisabled = operation === 'divide' && num === 0;
            const isSelected = selectedNumbers.includes(num);
            const isDisabled = isGameStarted || isZeroDisabled;

            return (
              <Pressable
                key={num}
                disabled={isDisabled}
                onPress={() => handleNumberClick(num)}
                accessibilityRole="button"
                accessibilityLabel={
                  isZeroDisabled
                    ? t.numberSelector.divideByZeroTitle
                    : String(num)
                }
                accessibilityState={{
                  selected: isSelected,
                  disabled: isDisabled,
                }}
                style={({ pressed }) => [
                  styles.item,
                  isMobile ? styles.mobileItem : styles.desktopItem,
                  isSelected && styles.selectedItem,
                  pressed && !isDisabled && styles.pressedItem,
                  isZeroDisabled && styles.zeroDisabledItem,
                  isGameStarted && styles.gameStartedItem,
                  isGameStarted && isSelected && styles.gameStartedSelectedItem,
                ]}
              >
                <Text
                  style={[
                    styles.itemText,
                    isMobile && styles.mobileItemText,
                    isGameStarted && styles.gameStartedText,
                    isGameStarted && isSelected && styles.gameStartedSelectedText,
                  ]}
                >
                  {num}
                </Text>
              </Pressable>
            );
          })}
          <Pressable
            disabled={isGameStarted}
            onPress={handleSelectAll}
            accessibilityRole="button"
            accessibilityState={{ disabled: isGameStarted }}
            style={({ pressed }) => [
              styles.item,
              isMobile ? styles.mobileItem : styles.desktopItem,
              pressed && !isGameStarted && styles.pressedItem,
              isGameStarted && styles.gameStartedItem,
            ]}
          >
            <Text
              style={[
                styles.itemText,
                isMobile && styles.mobileItemText,
                isGameStarted && styles.gameStartedText,
              ]}
            >
              {t.numberSelector.all}
            </Text>
          </Pressable>
        </View>
      ) : (
        <View style={[styles.presets, isMobile && styles.mobilePresets]}>
          {RANGE_PRESETS.map((preset) => {
            const isSelected =
              rangeMin === preset.min && rangeMax === preset.max;
            return (
              <Pressable
                key={preset.label}
                disabled={isGameStarted}
                onPress={() => setRange(preset.min, preset.max)}
                accessibilityRole="button"
                accessibilityState={{
                  selected: isSelected,
                  disabled: isGameStarted,
                }}
                style={({ pressed }) => [
                  styles.presetBtn,
                  isMobile && styles.mobilePresetBtn,
                  isSelected && styles.selectedItem,
                  pressed && !isGameStarted && styles.pressedItem,
                  isGameStarted && styles.gameStartedItem,
                  isGameStarted && isSelected && styles.gameStartedSelectedItem,
                ]}
              >
                <Text
                  style={[
                    styles.presetBtnText,
                    isSelected && styles.selectedPresetText,
                    isGameStarted && styles.gameStartedText,
                    isGameStarted && isSelected && styles.gameStartedSelectedText,
                  ]}
                >
                  {preset.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    width: '100%',
    gap: 10,
  },
  mobileWrapper: {
    alignItems: 'flex-start',
  },
  modeTabs: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radii.md,
    overflow: 'hidden',
  },
  modeTab: {
    paddingVertical: 5,
    paddingHorizontal: 14,
    backgroundColor: 'transparent',
  },
  modeTabText: {
    color: colors.primary,
    fontSize: 14,
  },
  activeTab: {
    backgroundColor: colors.primaryLight,
  },
  activeTabText: {
    fontWeight: '600',
  },
  disabledTab: {
    opacity: 0.5,
  },
  list: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  desktopList: {
    justifyContent: 'center',
    gap: 6,
  },
  mobileList: {
    justifyContent: 'flex-start',
    gap: spacing.sm,
  },
  item: {
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  desktopItem: {
    paddingVertical: 8,
    paddingHorizontal: 9,
    borderRadius: radii.sm,
  },
  mobileItem: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: radii.md,
  },
  itemText: {
    color: colors.primary,
    fontSize: 16,
  },
  mobileItemText: {
    fontSize: 17,
  },
  selectedItem: {
    backgroundColor: colors.primaryLight,
  },
  pressedItem: {
    backgroundColor: colors.primaryHover,
  },
  zeroDisabledItem: {
    opacity: 0.35,
  },
  presets: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  mobilePresets: {
    justifyContent: 'flex-start',
  },
  presetBtn: {
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radii.sm,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: 'transparent',
  },
  mobilePresetBtn: {
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: radii.md,
  },
  presetBtnText: {
    color: colors.primary,
    fontSize: 15,
  },
  selectedPresetText: {
    fontWeight: '600',
  },
  gameStartedItem: {
    opacity: 0.5,
    backgroundColor: colors.disabledBg,
    borderColor: colors.disabledBorder,
  },
  gameStartedSelectedItem: {
    backgroundColor: colors.primaryHover,
    borderColor: colors.primary,
  },
  gameStartedText: {
    color: colors.disabledText,
  },
  gameStartedSelectedText: {
    color: colors.primary,
  },
});
