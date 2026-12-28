import { useEffect, type ReactNode } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { useAnimatedValue } from '@/shared/lib/useAnimatedValue';
import { colors, radii, typography } from '@/shared/styles';

type ButtonVariant = 'primary' | 'start' | 'mobile-start';

export interface ButtonProps extends Omit<PressableProps, 'style' | 'children'> {
  children: ReactNode;
  variant?: ButtonVariant;
  isBlinking?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export const Button = ({
  children,
  variant = 'primary',
  isBlinking = false,
  disabled = false,
  style,
  textStyle,
  ...rest
}: ButtonProps) => {
  const pulseAnim = useAnimatedValue(0);

  useEffect(() => {
    if (!isBlinking || disabled) {
      pulseAnim.stopAnimation();
      pulseAnim.setValue(0);
      return;
    }

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 750,
          useNativeDriver: false,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0,
          duration: 750,
          useNativeDriver: false,
        }),
      ])
    );

    animation.start();
    return () => animation.stop();
  }, [isBlinking, disabled, pulseAnim]);

  const animatedBackgroundColor =
    isBlinking && !disabled
      ? pulseAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [colors.primaryDark, colors.danger],
        })
      : undefined;

  const isTextChild =
    typeof children === 'string' || typeof children === 'number';

  return (
    <Pressable disabled={disabled} {...rest}>
      {({ pressed }) => (
        <Animated.View
          style={[
            styles.base,
            styles[variant],
            pressed && !disabled && styles[`${variant}Pressed`],
            disabled && styles.disabled,
            animatedBackgroundColor
              ? { backgroundColor: animatedBackgroundColor }
              : undefined,
            style,
          ]}
        >
          {isTextChild ? (
            <Text style={[styles.text, styles[`${variant}Text`], textStyle]}>
              {children}
            </Text>
          ) : (
            children
          )}
        </Animated.View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: radii.sm,
  },
  primary: {
    backgroundColor: colors.success,
  },
  primaryPressed: {
    backgroundColor: colors.successHover,
  },
  start: {
    backgroundColor: colors.primaryDark,
    borderRadius: radii.sm,
  },
  startPressed: {
    backgroundColor: colors.primary,
  },
  'mobile-start': {
    backgroundColor: colors.primaryDark,
    borderRadius: radii.md,
    paddingVertical: 10,
    paddingHorizontal: 24,
  },
  'mobile-startPressed': {
    backgroundColor: colors.primary,
  },
  disabled: {
    backgroundColor: colors.disabled,
  },
  text: {
    color: colors.white,
    fontFamily: typography.fontFamilyBase,
    fontSize: typography.fontSizeBase,
    fontWeight: '500',
  },
  primaryText: {},
  startText: {},
  'mobile-startText': {
    fontSize: 17,
  },
});
