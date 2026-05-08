import { useCallback, useEffect, useState } from 'react';
import {
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { EmptyState } from '../components/EmptyState';
import { ErrorMessage } from '../components/ErrorMessage';
import { Loading } from '../components/Loading';
import { UserCard } from '../components/UserCard';
import { User } from '../types/user';

const colors = {
  background: '#0D1117',
  surface: '#161B22',
  border: '#30363D',
  text: '#F0F6FC',
  muted: '#9197AE',
  accent: '#F02D3A',
};

export function UsersFetchScreen() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const loadUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch('https://jsonplaceholder.typicode.com/users');

      if (!response.ok) {
        throw new Error(`Erro HTTP: ${response.status}`);
      }

      const data: User[] = await response.json();
      setUsers(data);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Erro ao carregar usuários.';

      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={users}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.container}
        ListHeaderComponent={
          <View>
            <View style={styles.header}>
              <Text style={styles.title}>Alunos Fetch</Text>
              <Text style={styles.subtitle}>
                Consulta de usuários usando Fetch API.
              </Text>
            </View>

            <Pressable style={styles.reloadButton} onPress={loadUsers}>
              <Text style={styles.reloadButtonText}>Recarregar</Text>
            </Pressable>

            {loading && <Loading message="Carregando alunos..." />}

            {!!error && <ErrorMessage message={error} onRetry={loadUsers} />}

            {!loading && !error && users.length === 0 && (
              <EmptyState message="Nenhum aluno encontrado." />
            )}
          </View>
        }
        renderItem={({ item }) => <UserCard user={item} />}
      />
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
    marginBottom: 16,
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
  reloadButton: {
    backgroundColor: colors.accent,
    borderRadius: 14,
    paddingVertical: 13,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  reloadButtonText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '800',
  },
});