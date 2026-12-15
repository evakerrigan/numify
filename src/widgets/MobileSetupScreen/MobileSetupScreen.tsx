import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useGameSetupStatus, useGameStore } from '@/entities/game';
import { AttemptsInput } from '@/features/AttemptsInput';
import { NumberSelector } from '@/features/NumberSelector';
import { OperationSelector } from '@/features/OperationSelector';
import { useTranslation } from '@/shared/i18n';
import { colors, radii } from '@/shared/styles';
import { Button } from '@/shared/ui';

const ANGRY_CAT_IMAGE = require('../../../assets/images/angry-cat.png');

interface MobileSetupScreenProps {
  onGameStart: () => void;
}

interface BlinkingTextProps {
  isBlinking: boolean;
  style: object;
  children: string;
}

const BlinkingText = ({ isBlinking, style, children }: BlinkingTextProps) => {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!isBlinking) {
      anim.stopAnimation();
      anim.setValue(0);
      return;
    }

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(anim, {
          toValue: 1,
          duration: 750,
          useNativeDriver: false,
        }),
        Animated.timing(anim, {
          toValue: 0,
          duration: 750,
          useNativeDriver: false,
        }),
      ])
    );

    loop.start();
    return () => loop.stop();
  }, [isBlinking, anim]);

  const color = isBlinking
    ? anim.interpolate({
        inputRange: [0, 1],
        outputRange: [colors.primary, colors.danger],
      })
    : colors.primary;

  return <Animated.Text style={[style, { color }]}>{children}</Animated.Text>;
};

export const MobileSetupScreen = ({ onGameStart }: MobileSetupScreenProps) => {
  const insets = useSafeAreaInsets();
  const message = useGameStore((s) => s.message);
  const startGame = useGameStore((s) => s.startGame);
  const { t } = useTranslation();
  const [isSetupEnabled, setIsSetupEnabled] = useState(false);
  const [hasAttemptedStart, setHasAttemptedStart] = useState(false);

  const {
    hasOperation,
    hasValidSelection,
    isOperationBlinking,
    isNumbersBlinking,
    isAttemptsBlinking,
    isReadyToStart,
    promptText,
  } = useGameSetupStatus({
    numbers: t.mobileSetup.selectNumbersDefault,
    range: t.mobileSetup.selectRangeDefault,
  });

  const isStep1Active = isSetupEnabled;
  const isStep2Active = isSetupEnabled && hasOperation;
  const isStep3Active = isSetupEnabled && hasOperation && hasValidSelection;

  const handleStart = () => {
    const gameStarted = startGame();
    if (gameStarted) {
      setHasAttemptedStart(false);
      onGameStart();
    } else {
      setHasAttemptedStart(true);
      setIsSetupEnabled(true);
    }
  };

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top + 64,
            paddingBottom: insets.bottom + 28,
          },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{t.mobileSetup.title}</Text>
            <Pressable
              onPress={() => setIsSetupEnabled((prev) => !prev)}
              accessibilityRole="switch"
              accessibilityState={{ checked: isSetupEnabled }}
              accessibilityLabel={t.mobileSetup.setupToggleAriaLabel}
              style={[
                styles.toggleSwitch,
                isSetupEnabled && styles.toggleSwitchOn,
              ]}
            >
              <View
                style={[
                  styles.toggleThumb,
                  isSetupEnabled && styles.toggleThumbOn,
                ]}
              />
            </Pressable>
          </View>

          <View
            style={[styles.step, !isStep1Active && styles.stepDisabled]}
            pointerEvents={isStep1Active ? 'auto' : 'none'}
          >
            <Text style={styles.stepNumber}>1.</Text>
            <View style={styles.stepBody}>
              <BlinkingText
                isBlinking={hasAttemptedStart && isOperationBlinking}
                style={styles.instructionText}
              >
                {t.mobileSetup.selectOperation}
              </BlinkingText>
              <OperationSelector isMobile />
            </View>
          </View>

          <View
            style={[styles.step, !isStep2Active && styles.stepDisabled]}
            pointerEvents={isStep2Active ? 'auto' : 'none'}
          >
            <Text style={styles.stepNumber}>2.</Text>
            <View style={styles.stepBody}>
              <BlinkingText
                isBlinking={hasAttemptedStart && isNumbersBlinking}
                style={styles.instructionText}
              >
                {promptText}
              </BlinkingText>
              <NumberSelector isMobile />
            </View>
          </View>

          <View
            style={[styles.step, !isStep3Active && styles.stepDisabled]}
            pointerEvents={isStep3Active ? 'auto' : 'none'}
          >
            <Text style={styles.stepNumber}>3.</Text>
            <View style={styles.attemptsBody}>
              <BlinkingText
                isBlinking={hasAttemptedStart && isAttemptsBlinking}
                style={styles.attemptsText}
              >
                {t.mobileSetup.attemptsCount}
              </BlinkingText>
              <AttemptsInput isMobile />
            </View>
          </View>

          <View style={styles.startSection}>
            {message ? <Text style={styles.errorText}>{message}</Text> : null}
            <Button
              variant="mobile-start"
              isBlinking={isReadyToStart}
              onPress={handleStart}
            >
              {t.mobileSetup.start}
            </Button>
          </View>
        </View>
      </ScrollView>

      <View
        style={[styles.catWrapper, { bottom: insets.bottom + 8 }]}
        pointerEvents="none"
      >
        <View style={styles.catBubble}>
          <Text style={styles.catBubbleText}>{t.mobileSetup.catHint}</Text>
          <View style={styles.catBubbleArrow} />
        </View>
        <Image
          source={ANGRY_CAT_IMAGE}
          style={styles.catIllustration}
          resizeMode="contain"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.footerBg,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  container: {
    width: '100%',
    maxWidth: 400,
    gap: 28,
    zIndex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingLeft: 28,
  },
  title: {
    fontSize: 23,
    fontWeight: '700',
    color: colors.primary,
  },
  toggleSwitch: {
    width: 48,
    height: 26,
    padding: 2,
    borderWidth: 1,
    borderColor: colors.disabledBorder,
    borderRadius: radii.pill,
    backgroundColor: colors.disabledBg,
    justifyContent: 'center',
  },
  toggleSwitchOn: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  toggleThumb: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.white,
  },
  toggleThumbOn: {
    transform: [{ translateX: 22 }],
  },
  step: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    width: '100%',
  },
  stepDisabled: {
    opacity: 0.35,
  },
  stepNumber: {
    width: 20,
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 22,
    color: colors.primary,
  },
  stepBody: {
    flex: 1,
    alignItems: 'flex-start',
    gap: 12,
  },
  attemptsBody: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  instructionText: {
    fontSize: 16,
    lineHeight: 22,
    color: colors.primary,
  },
  attemptsText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 21,
    color: colors.primary,
  },
  startSection: {
    alignItems: 'flex-start',
    paddingLeft: 28,
    gap: 10,
    marginTop: 8,
  },
  errorText: {
    color: colors.danger,
    fontSize: 15,
  },
  catWrapper: {
    position: 'absolute',
    right: 8,
    alignItems: 'flex-end',
    zIndex: 0,
  },
  catBubble: {
    position: 'relative',
    maxWidth: 170,
    marginRight: 12,
    marginBottom: 6,
    paddingVertical: 7,
    paddingHorizontal: 11,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  catBubbleText: {
    color: colors.footerBg,
    fontSize: 12.5,
    fontWeight: '500',
    lineHeight: 16,
    textAlign: 'center',
  },
  catBubbleArrow: {
    position: 'absolute',
    right: 22,
    bottom: -6,
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 7,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: colors.white,
  },
  catIllustration: {
    width: 115,
    height: 115,
  },
});
