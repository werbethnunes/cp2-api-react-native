import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useQuery } from '@tanstack/react-query';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { ErrorMessage } from '../components/ErrorMessage';
import { Loading } from '../components/Loading';
import { RootStackParamList } from '../navigation/types';
import { userService } from '../services/userService';
import { User } from '../types/user';

type Props = NativeStackScreenProps<RootStackParamList, 'UserDetails'>;

const colors = {
  background: '#0D1117',
  surface: '#161B22',
  surfaceLight: '#21262D',
  border: '#30363D',
  text: '#F0F6FC',
  muted: '#9197AE',
  accent: '#F02D3A',
};

export function UserDetailsScreen({ route, navigation }: Props) {
  const { userId } = route.params;

  const {
    data: user,
    isPending,
    isError,
    error,
    refetch,
  } = useQuery<User, Error>({
    queryKey: ['user', userId],
    queryFn: () => userService.findById(userId),
  });

  if (isPending) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centerContent}>
          <Loading message="Carregando detalhes do aluno..." />
        </View>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <ErrorMessage message={error.message} onRetry={() => void refetch()} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user.name.charAt(0)}</Text>
          </View>

          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.username}>@{user.username}</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>Dados do aluno</Text>

          <View style={styles.infoItem}>
            <Text style={styles.label}>E-mail</Text>
            <Text style={styles.value}>{user.email}</Text>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.label}>Telefone</Text>
            <Text style={styles.value}>{user.phone}</Text>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.label}>Website</Text>
            <Text style={styles.value}>{user.website}</Text>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.label}>Empresa</Text>
            <Text style={styles.value}>{user.company.name}</Text>
          </View>
        </View>

        <Pressable
          style={styles.button}
          onPress={() =>
            navigation.navigate('UserPosts', {
              userId: user.id,
              userName: user.name,
            })
          }
        >
          <Text style={styles.buttonText}>Ver publicações</Text>
        </Pressable>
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
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  profileCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 24,
    padding: 22,
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  avatarText: {
    color: colors.text,
    fontSize: 30,
    fontWeight: '900',
  },
  name: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '900',
    textAlign: 'center',
  },
  username: {
    color: colors.muted,
    fontSize: 15,
    marginTop: 4,
  },
  infoCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 14,
  },
  infoItem: {
    backgroundColor: colors.surfaceLight,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  label: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 4,
  },
  value: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
  },
  button: {
    backgroundColor: colors.accent,
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '900',
  },
});