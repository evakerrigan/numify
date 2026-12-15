import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useShallow } from 'zustand/react/shallow';
import { useGameStore } from '@/entities/game';
import { useTranslation } from '@/shared/i18n';
import { colors } from '@/shared/styles';

interface StatsProps {
  isMobile?: boolean;
}

export const Stats = ({ isMobile = false }: StatsProps) => {
  const insets = useSafeAreaInsets();
  const { count, goodCount, badCount } = useGameStore(
    useShallow((s) => ({
      count: s.count,
      goodCount: s.goodCount,
      badCount: s.badCount,
    }))
  );
  const { t } = useTranslation();

  if (isMobile) {
    return (
      <View style={[styles.mobileStats, { paddingTop: insets.top + 10 }]}>
        <View style={styles.mobileStatsContainer}>
          <View style={styles.mobileStatItem}>
            <Text style={styles.mobileStatLabel}>{t.stats.total}</Text>
            <Text style={[styles.mobileStatValue, styles.temp]}>{count}</Text>
          </View>
          <View style={styles.mobileStatItem}>
            <Text style={styles.mobileStatLabel}>{t.stats.success}</Text>
            <Text style={[styles.mobileStatValue, styles.yes]}>
              {goodCount}
            </Text>
          </View>
          <View style={styles.mobileStatItem}>
            <Text style={styles.mobileStatLabel}>{t.stats.failed}</Text>
            <Text style={[styles.mobileStatValue, styles.not]}>
              {badCount}
            </Text>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.desktopStats}>
      <Text style={styles.desktopStatText}>
        {t.stats.total} <Text style={styles.temp}>{count}</Text>
      </Text>
      <Text style={styles.desktopStatText}>
        {t.stats.success} <Text style={styles.yes}>{goodCount}</Text>
      </Text>
      <Text style={styles.desktopStatText}>
        {t.stats.failed} <Text style={styles.not}>{badCount}</Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  mobileStats: {
    backgroundColor: colors.footerBg,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.primary,
  },
  mobileStatsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 10,
    paddingLeft: 16,
    paddingRight: 130,
  },
  mobileStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  mobileStatLabel: {
    fontSize: 14,
    marginBottom: 4,
    color: colors.primary,
  },
  mobileStatValue: {
    fontSize: 19,
    fontWeight: '700',
  },
  desktopStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  desktopStatText: {
    color: colors.primary,
    fontSize: 16,
  },
  temp: {
    color: colors.primary,
  },
  yes: {
    color: colors.success,
  },
  not: {
    color: colors.danger,
  },
});
