import { StyleSheet, Text, View } from 'react-native';

type EmptyStateProps = {
  message: string;
};

const colors = {
  text: '#273043',
  secondary: '#9197AE',
  white: '#FFFFFF',
};

export function EmptyState({ message }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nenhum resultado</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    gap: 8,
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  message: {
    color: colors.secondary,
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
});