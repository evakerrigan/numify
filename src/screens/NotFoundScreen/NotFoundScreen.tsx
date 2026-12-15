import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export const NotFoundScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.code}>404</Text>
      <Text style={styles.title}>Страница не найдена</Text>
      <Link href="/" style={styles.link}>
        На главную
      </Link>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9fa',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  code: {
    fontSize: 48,
    fontWeight: '700',
    color: '#5e676f',
    marginBottom: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#5e676f',
    marginBottom: 12,
  },
  link: {
    fontSize: 16,
    color: '#6cade5',
  },
});
