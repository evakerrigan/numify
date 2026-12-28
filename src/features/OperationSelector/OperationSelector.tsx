import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useShallow } from 'zustand/react/shallow';
import { useGameStore } from '@/entities/game';
import { useTranslation } from '@/shared/i18n';
import { colors, radii, spacing } from '@/shared/styles';
import { OPERATIONS, type OperationType } from '@/shared/types';

interface OperationSelectorProps {
  isMobile?: boolean;
}

export const OperationSelector = ({
  isMobile = false,
}: OperationSelectorProps) => {
  const { operation, setOperation, isGameStarted } = useGameStore(
    useShallow((s) => ({
      operation: s.operation,
      setOperation: s.setOperation,
      isGameStarted: s.isGameStarted,
    }))
  );
  const { t } = useTranslation();

  const handleSelect = (op: OperationType) => {
    if (isGameStarted) return;
    setOperation(op);
  };

  return (
    <View
      style={[
        styles.list,
        isMobile ? styles.mobileList : styles.desktopList,
      ]}
    >
      {[
        ...OPERATIONS.map((op) => ({
          id: op.id as OperationType,
          display: op.symbol,
          label: t.operations[op.id].label,
          isText: false,
        })),
        {
          id: 'all' as OperationType,
          display: t.operations.all.label,
          label: t.operations.all.label,
          isText: true,
        },
      ].map((op) => {
        const isSelected = operation === op.id;

        return (
          <Pressable
            key={op.id}
            disabled={isGameStarted}
            onPress={() => handleSelect(op.id)}
            accessibilityRole="button"
            accessibilityLabel={op.label}
            accessibilityState={{
              selected: isSelected,
              disabled: isGameStarted,
            }}
            style={({ pressed }) => [
              styles.item,
              isMobile ? styles.mobileItem : styles.desktopItem,
              isSelected && styles.selectedItem,
              pressed && !isGameStarted && styles.pressedItem,
              isGameStarted && styles.disabledItem,
              isGameStarted && isSelected && styles.disabledSelectedItem,
            ]}
          >
            <Text
              style={[
                styles.symbol,
                isMobile ? styles.mobileSymbol : styles.desktopSymbol,
                op.isText && styles.allLabel,
                isGameStarted && styles.disabledSymbol,
                isGameStarted && isSelected && styles.disabledSelectedSymbol,
              ]}
            >
              {op.display}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  list: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  desktopList: {
    justifyContent: 'center',
    marginBottom: 10,
  },
  mobileList: {
    justifyContent: 'flex-start',
  },
  item: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.primary,
    backgroundColor: 'transparent',
  },
  desktopItem: {
    minWidth: 36,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: radii.sm,
  },
  mobileItem: {
    minWidth: 44,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: radii.md,
  },
  selectedItem: {
    backgroundColor: colors.primaryLight,
  },
  pressedItem: {
    backgroundColor: colors.primaryHover,
  },
  disabledItem: {
    opacity: 0.5,
    backgroundColor: colors.disabledBg,
    borderColor: colors.disabledBorder,
  },
  disabledSelectedItem: {
    backgroundColor: colors.primaryHover,
    borderColor: colors.primary,
  },
  symbol: {
    fontWeight: '600',
    color: colors.primary,
  },
  desktopSymbol: {
    fontSize: 16,
  },
  mobileSymbol: {
    fontSize: 17,
  },
  allLabel: {
    fontSize: 15,
  },
  disabledSymbol: {
    color: colors.disabledText,
  },
  disabledSelectedSymbol: {
    color: colors.primary,
  },
});
