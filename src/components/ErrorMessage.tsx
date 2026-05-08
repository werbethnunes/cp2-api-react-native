import { Pressable, StyleSheet, Text, View } from 'react-native';

type ErrorMessageProps = {
  message: string;
  onRetry?: () => void;
};

const colors = {
  text: '#273043',
  danger: '#DD0426',
  white: '#FFFFFF',
};

export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ops, algo deu errado</Text>
      <Text style={styles.message}>{message}</Text>

      {onRetry && (
        <Pressable style={styles.button} onPress={onRetry}>
          <Text style={styles.buttonText}>Tentar novamente</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    gap: 10,
  },
  title: {
    color: colors.danger,
    fontSize: 18,
    fontWeight: '700',
  },
  message: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 22,
  },
  button: {
    backgroundColor: colors.danger,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: colors.white,
    fontWeight: '700',
  },
});