import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MobileKeyboard } from '@/features/MobileKeyboard';
import { colors } from '@/shared/styles';

export const Footer = () => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.footer,
        { paddingBottom: Math.max(insets.bottom, 10) },
      ]}
    >
      <MobileKeyboard />
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    width: '100%',
    backgroundColor: colors.footerBg,
  },
});
