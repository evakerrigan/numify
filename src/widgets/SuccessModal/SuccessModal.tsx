import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useShallow } from 'zustand/react/shallow';
import { useGameStore } from '@/entities/game';
import { useTranslation } from '@/shared/i18n';
import { colors, spacing } from '@/shared/styles';
import { Modal } from '@/shared/ui';

const GIF_MAP: Record<number, ReturnType<typeof require>> = {
  1: require('../../../assets/gifs/1.gif'),
  2: require('../../../assets/gifs/2.gif'),
  3: require('../../../assets/gifs/3.gif'),
  4: require('../../../assets/gifs/4.gif'),
};

export const SuccessModal = () => {
  const {
    isSuccessModalOpen,
    closeSuccessModal,
    currentGifNumber,
    congratulationIndex,
  } = useGameStore(
    useShallow((s) => ({
      isSuccessModalOpen: s.isSuccessModalOpen,
      closeSuccessModal: s.closeSuccessModal,
      currentGifNumber: s.currentGifNumber,
      congratulationIndex: s.congratulationIndex,
    }))
  );
  const { t } = useTranslation();
  const congratulation =
    t.successModal.congratulations[congratulationIndex] ??
    t.successModal.congratulations[0];

  const gifSource = GIF_MAP[currentGifNumber] ?? GIF_MAP[1];

  return (
    <Modal isOpen={isSuccessModalOpen} onClose={closeSuccessModal}>
      <Text style={styles.title}>{congratulation.title}</Text>
      <Text style={styles.message}>{congratulation.message}</Text>
      <View style={styles.imageContainer}>
        <Image
          source={gifSource}
          accessibilityLabel={t.successModal.gifAlt}
          style={styles.image}
          contentFit="contain"
        />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: spacing.md,
  },
  message: {
    fontSize: 16,
    color: colors.primary,
    lineHeight: 24,
    marginBottom: spacing.md,
  },
  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: 220,
  },
});
