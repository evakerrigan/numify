import { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useShallow } from 'zustand/react/shallow';
import { useGameStore } from '@/entities/game';
import { useTranslation } from '@/shared/i18n';
import { colors } from '@/shared/styles';
import { Footer } from '@/widgets/Footer';
import { GameArea } from '@/widgets/GameArea';
import { HeaderButtons } from '@/widgets/HeaderButtons';
import { InstructionModal } from '@/widgets/InstructionModal';
import { MobileSetupScreen } from '@/widgets/MobileSetupScreen';
import { Stats } from '@/widgets/Stats';
import { SuccessModal } from '@/widgets/SuccessModal';

export const HomeScreen = () => {
  const insets = useSafeAreaInsets();
  const { isGameStarted, isRedBackground } = useGameStore(
    useShallow((s) => ({
      isGameStarted: s.isGameStarted,
      isRedBackground: s.isRedBackground,
    }))
  );
  const { t } = useTranslation();
  const [isMobileGameActive, setIsMobileGameActive] = useState(false);

  const bgAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!isGameStarted) {
      setIsMobileGameActive(false);
    }
  }, [isGameStarted]);

  useEffect(() => {
    Animated.timing(bgAnim, {
      toValue: isRedBackground ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [isRedBackground, bgAnim]);

  const backgroundColor = bgAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.mainBg, colors.danger],
  });

  const handleMobileGameStart = () => {
    setIsMobileGameActive(true);
  };

  return (
    <Animated.View style={[styles.app, { backgroundColor }]}>
      <StatusBar style={isMobileGameActive && !isRedBackground ? 'light' : 'light'} />

      {!isMobileGameActive ? (
        <MobileSetupScreen onGameStart={handleMobileGameStart} />
      ) : (
        <View style={styles.mainGameScreen}>
          <Stats isMobile />
          <GameArea />
          <Footer />
        </View>
      )}

      {!isMobileGameActive && (
        <View style={[styles.brand, { top: insets.top + 10 }]}>
          <Text style={styles.brandName}>Numify</Text>
          <Text style={styles.brandSubtitle}>{t.header.brandSubtitle}</Text>
        </View>
      )}

      <HeaderButtons />
      <SuccessModal />
      <InstructionModal />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  app: {
    flex: 1,
  },
  mainGameScreen: {
    flex: 1,
  },
  brand: {
    position: 'absolute',
    left: 20,
    zIndex: 100,
    gap: 2,
  },
  brandName: {
    fontSize: 19,
    fontWeight: '300',
    letterSpacing: 0.5,
    color: colors.primary,
  },
  brandSubtitle: {
    fontSize: 11.5,
    fontWeight: '400',
    color: colors.silver,
  },
});
