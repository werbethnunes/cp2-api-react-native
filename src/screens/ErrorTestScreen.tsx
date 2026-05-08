import { useCallback, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { EmptyState } from '../components/EmptyState';
import { ErrorMessage } from '../components/ErrorMessage';
import { Loading } from '../components/Loading';

const colors = {
  background: '#0D1117',
  surface: '#161B22',
  border: '#30363D',
  text: '#F0F6FC',
  muted: '#9197AE',
  accent: '#F02D3A',
};

type TestResult = {
  status: number;
  message: string;
};

export function ErrorTestScreen() {
  const [result, setResult] = useState<TestResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const testError = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      setResult(null);

      const response = await fetch(
        'https://jsonplaceholder.typicode.com/rota-inexistente'
      );

      if (!response.ok) {
        throw new Error(`Erro HTTP: ${response.status}`);
      }

      setResult({
        status: response.status,
        message: 'Conexão realizada com sucesso.',
      });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Não foi possível concluir o teste.';

      setError(`Não foi possível concluir a solicitação. ${message}`);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Teste de conexão</Text>
          <Text style={styles.subtitle}>Validação de resposta da API</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Verificar conexão</Text>

          <Pressable
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={testError}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Testando...' : 'Executar teste'}
            </Text>
          </Pressable>
        </View>

        {loading && (
          <View style={styles.feedbackArea}>
            <Loading message="Testando conexão..." />
          </View>
        )}

        {!!error && (
          <View style={styles.feedbackArea}>
            <ErrorMessage message={error} onRetry={testError} />
          </View>
        )}

        {!loading && !error && !result && (
          <View style={styles.feedbackArea}>
            <EmptyState message="Nenhum teste executado ainda." />
          </View>
        )}

        {result && (
          <View style={styles.successCard}>
            <Text style={styles.successTitle}>Teste concluído</Text>
            <Text style={styles.successText}>Status: {result.status}</Text>
            <Text style={styles.successText}>{result.message}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    padding: 20,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 18,
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.muted,
    fontSize: 15,
    marginTop: 6,
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 22,
    padding: 18,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 18,
  },
  button: {
    backgroundColor: colors.accent,
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '900',
  },
  feedbackArea: {
    marginTop: 16,
  },
  successCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: '#2EA043',
    borderRadius: 18,
    padding: 18,
    marginTop: 16,
  },
  successTitle: {
    color: '#2EA043',
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 6,
  },
  successText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
    marginTop: 4,
  },
});