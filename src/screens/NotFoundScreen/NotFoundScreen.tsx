import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from '@/shared/i18n';
import { colors, spacing } from '@/shared/styles';
import { Button } from '@/shared/ui';

export const NotFoundScreen = () => {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>404</Text>
      <Text style={styles.subtitle}>{t.notFound.subtitle}</Text>
      <Text style={styles.description}>{t.notFound.description}</Text>
      <Button variant="primary" onPress={() => router.replace('/')}>
        {t.notFound.backHome}
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.mainBg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  title: {
    fontSize: 56,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: 22,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  description: {
    fontSize: 15,
    color: colors.textLight,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
});
