import { type ReactNode } from 'react';
import {
  Modal as RNModal,
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { CloseIcon } from '@/shared/assets/icons';
import { colors, radii, spacing } from '@/shared/styles';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
}

export const Modal = ({
  isOpen,
  onClose,
  children,
  contentStyle,
}: ModalProps) => {
  return (
    <RNModal
      visible={isOpen}
      transparent
      statusBarTranslucent
      navigationBarTranslucent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <Pressable
          style={[StyleSheet.absoluteFill, styles.backdropPressArea]}
          onPress={onClose}
          accessibilityLabel="Close modal"
        />
        <View style={[styles.content, contentStyle]}>
          <View style={styles.header}>
            <Pressable
              onPress={onClose}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Close"
              style={({ pressed }) => [
                styles.closeButton,
                pressed && styles.closeButtonPressed,
              ]}
            >
              <CloseIcon size={20} color={colors.textLight} />
            </Pressable>
          </View>
          {children}
        </View>
      </View>
    </RNModal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  backdropPressArea: {
    backgroundColor: colors.overlay,
  },
  content: {
    width: '90%',
    maxWidth: 600,
    maxHeight: '85%',
    backgroundColor: colors.footerBg,
    borderWidth: 1,
    borderColor: colors.modalBorder,
    borderRadius: radii.md,
    padding: spacing.lg,
  },
  header: {
    alignItems: 'flex-end',
    marginBottom: spacing.xs,
  },
  closeButton: {
    padding: spacing.xs,
  },
  closeButtonPressed: {
    opacity: 0.7,
  },
});
