import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useShallow } from 'zustand/react/shallow';
import { useGameStore } from '@/entities/game';
import { useTranslation } from '@/shared/i18n';
import { colors, spacing } from '@/shared/styles';
import { Modal } from '@/shared/ui';

export const InstructionModal = () => {
  const { isInstructionModalOpen, closeInstructionModal } = useGameStore(
    useShallow((s) => ({
      isInstructionModalOpen: s.isInstructionModalOpen,
      closeInstructionModal: s.closeInstructionModal,
    }))
  );
  const { t } = useTranslation();

  const handleOpenTelegram = () => {
    void Linking.openURL('https://t.me/EvaKerrigan');
  };

  return (
    <Modal isOpen={isInstructionModalOpen} onClose={closeInstructionModal}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.paragraph}>{t.instruction.description}</Text>

        <View style={styles.list}>
          {t.instruction.bullets.map((bullet, index) => (
            <View key={index} style={styles.listItem}>
              <Text style={styles.bullet}>▪</Text>
              <Text style={styles.listText}>{bullet}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.paragraph}>{t.instruction.guideTitle}</Text>

        <View style={styles.stepsList}>
          {t.instruction.steps.map((step, index) => (
            <View key={index} style={styles.stepItem}>
              <Text style={styles.stepText}>
                {index + 1}. {step}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.about}>
          <Text style={styles.aboutText}>{t.instruction.contactPrefix} </Text>
          <Pressable onPress={handleOpenTelegram}>
            <Text style={styles.link}>EvaKerrigan</Text>
          </Pressable>
        </View>
      </ScrollView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  paragraph: {
    color: colors.primary,
    fontSize: 15,
    lineHeight: 24,
    marginBottom: spacing.md,
  },
  list: {
    marginBottom: spacing.md,
    paddingLeft: spacing.sm,
    gap: spacing.sm,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  bullet: {
    color: colors.primary,
    fontSize: 14,
    lineHeight: 22,
  },
  listText: {
    flex: 1,
    color: colors.primary,
    fontSize: 15,
    lineHeight: 22,
  },
  stepsList: {
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  stepItem: {
    gap: 4,
  },
  stepText: {
    color: colors.primary,
    fontSize: 15,
    lineHeight: 22,
  },
  about: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingTop: spacing.lg,
    paddingBottom: 10,
  },
  aboutText: {
    color: colors.primary,
    fontSize: 14,
  },
  link: {
    color: colors.textLight,
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});
