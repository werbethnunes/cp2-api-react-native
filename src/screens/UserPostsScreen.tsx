import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useQuery } from '@tanstack/react-query';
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
import { PostCard } from '../components/PostCard';
import { RootStackParamList } from '../navigation/types';
import { postService } from '../services/postService';
import { Post } from '../types/post';

type Props = NativeStackScreenProps<RootStackParamList, 'UserPosts'>;

const colors = {
  background: '#0D1117',
  text: '#F0F6FC',
  muted: '#9197AE',
  accent: '#F02D3A',
};

export function UserPostsScreen({ route }: Props) {
  const { userId, userName } = route.params;

  const {
    data: posts = [],
    isPending,
    isError,
    error,
    isFetching,
    refetch,
  } = useQuery<Post[], Error>({
    queryKey: ['user-posts', userId],
    queryFn: () => postService.findByUserId(userId),
  });

  function reload() {
    void refetch();
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={posts}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.container}
        ListHeaderComponent={
          <View>
            <View style={styles.header}>
              <Text style={styles.title}>Publicações</Text>
              <Text style={styles.subtitle}>{userName}</Text>
            </View>

            <Pressable style={styles.reloadButton} onPress={reload}>
              <Text style={styles.reloadButtonText}>
                {isFetching && !isPending ? 'Atualizando...' : 'Recarregar'}
              </Text>
            </Pressable>

            {isPending && <Loading message="Carregando publicações..." />}

            {isError && (
              <ErrorMessage message={error.message} onRetry={reload} />
            )}

            {!isPending && !isError && posts.length === 0 && (
              <EmptyState message="Nenhuma publicação encontrada." />
            )}
          </View>
        }
        renderItem={({ item }) => <PostCard post={item} />}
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