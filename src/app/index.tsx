import { StyleSheet, Text, View } from 'react-native';

export default function HomeRoute() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Numify</Text>
      <Text style={styles.subtitle}>Expo Router готов к переносу</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9fa',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#5e676f',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#adadad',
  },
});
