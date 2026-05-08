import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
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
import { useUsers } from '../hooks/useUsers';
import { RootStackParamList } from '../navigation/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const colors = {
  background: '#0D1117',
  surface: '#161B22',
  border: '#30363D',
  text: '#F0F6FC',
  muted: '#9197AE',
  accent: '#F02D3A',
};

export function UsersScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { users, loading, error, isFetching, reload } = useUsers();

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={users}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.container}
        ListHeaderComponent={
          <View>
            <View style={styles.header}>
              <Text style={styles.title}>Alunos</Text>
              <Text style={styles.subtitle}>
                Lista de registros disponíveis no portal.
              </Text>
            </View>

            <Pressable style={styles.reloadButton} onPress={reload}>
              <Text style={styles.reloadButtonText}>
                {isFetching && !loading ? 'Atualizando...' : 'Recarregar'}
              </Text>
            </Pressable>

            {loading && <Loading message="Carregando alunos..." />}

            {!!error && <ErrorMessage message={error} onRetry={reload} />}

            {!loading && !error && users.length === 0 && (
              <EmptyState message="Nenhum aluno encontrado." />
            )}
          </View>
        }
        renderItem={({ item }) => (
          <UserCard
            user={item}
            onPress={() =>
              navigation.navigate('UserDetails', {
                userId: item.id,
              })
            }
          />
        )}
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