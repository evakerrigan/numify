import { useEffect } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { useShallow } from 'zustand/react/shallow';
import { useGameStore } from '@/entities/game';
import { CheckIcon, CloseIcon } from '@/shared/assets/icons';
import { useAnimatedValue } from '@/shared/lib/useAnimatedValue';
import { colors, radii, shadows } from '@/shared/styles';
import { OPERATION_MAP } from '@/shared/types';

export const GameArea = () => {
  const { width } = useWindowDimensions();
  const isSmallMobile = width <= 450;

  const {
    operation,
    currentOperation,
    firstNumber,
    secondNumber,
    answer,
    checkAnswer,
    showSuccessCheckmark,
    showFailureCheckmark,
    message,
  } = useGameStore(
    useShallow((s) => ({
      operation: s.operation,
      currentOperation: s.currentOperation,
      firstNumber: s.firstNumber,
      secondNumber: s.secondNumber,
      answer: s.answer,
      checkAnswer: s.checkAnswer,
      showSuccessCheckmark: s.showSuccessCheckmark,
      showFailureCheckmark: s.showFailureCheckmark,
      message: s.message,
    }))
  );

  const scaleAnim = useAnimatedValue(0);

  useEffect(() => {
    if (!showSuccessCheckmark && !showFailureCheckmark) {
      scaleAnim.setValue(0);
      return;
    }

    scaleAnim.setValue(0);
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 6,
      tension: 80,
      useNativeDriver: true,
    }).start();
  }, [showSuccessCheckmark, showFailureCheckmark, message, scaleAnim]);

  const cardFontSize = isSmallMobile ? 36 : 48;

  return (
    <View style={styles.main}>
      <View style={styles.container}>
        <View style={styles.multiContainer}>
          <View style={styles.numberCard}>
            <Text style={[styles.numberText, { fontSize: cardFontSize }]}>
              {firstNumber ?? ''}
            </Text>
          </View>

          <Text style={styles.operator}>
            {currentOperation
              ? OPERATION_MAP[currentOperation].symbol
              : operation && operation !== 'all'
                ? OPERATION_MAP[operation].symbol
                : ''}
          </Text>

          <View style={styles.numberCard}>
            <Text style={[styles.numberText, { fontSize: cardFontSize }]}>
              {secondNumber ?? ''}
            </Text>
          </View>

          <Pressable
            onPress={checkAnswer}
            accessibilityRole="button"
            accessibilityLabel="Check answer"
            style={({ pressed }) => [
              styles.equalsButton,
              pressed && styles.equalsButtonPressed,
            ]}
          >
            <Text style={styles.equalsText}>=</Text>
          </Pressable>

          <View style={styles.numberCard}>
            <Text style={[styles.numberText, { fontSize: cardFontSize }]}>
              {answer}
            </Text>
          </View>
        </View>

        <View style={styles.feedbackContainer}>
          {(showSuccessCheckmark || showFailureCheckmark) && (
            <Animated.View
              style={[
                styles.checkmark,
                {
                  transform: [{ scale: scaleAnim }],
                },
              ]}
            >
              {showSuccessCheckmark ? (
                <CheckIcon size={28} color={colors.success} />
              ) : (
                <CloseIcon size={28} color={colors.danger} />
              )}
            </Animated.View>
          )}
          {message ? <Text style={styles.message}>{message}</Text> : null}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  container: {
    alignItems: 'center',
  },
  multiContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    maxWidth: 500,
    gap: 6,
  },
  numberCard: {
    flex: 1,
    aspectRatio: 1,
    maxWidth: 120,
    minHeight: 64,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.card,
  },
  numberText: {
    color: colors.primary,
    fontWeight: '400',
    textAlign: 'center',
  },
  operator: {
    fontSize: 28,
    color: colors.text,
    marginHorizontal: 2,
  },
  equalsButton: {
    paddingHorizontal: 8,
    paddingVertical: 10,
  },
  equalsButtonPressed: {
    opacity: 0.6,
  },
  equalsText: {
    fontSize: 30,
    color: colors.text,
  },
  feedbackContainer: {
    marginTop: 20,
    minHeight: 60,
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 8,
    paddingHorizontal: 16,
  },
  checkmark: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    fontSize: 15,
    color: colors.text,
    textAlign: 'center',
  },
});
