import { useState } from 'react';
import { Animated } from 'react-native';

/**
 * Cross-platform replacement for React Native's `useAnimatedValue`,
 * which is not implemented in `react-native-web`.
 */
export const useAnimatedValue = (initialValue: number): Animated.Value => {
  const [value] = useState(() => new Animated.Value(initialValue));
  return value;
};
