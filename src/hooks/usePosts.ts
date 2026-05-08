import AsyncStorage from '@react-native-async-storage/async-storage';
import { useQuery } from '@tanstack/react-query';

import { postService } from '../services/postService';
import { Post } from '../types/post';

const POSTS_CACHE_KEY = '@portal_academico:posts';

async function getPostsWithCache(): Promise<Post[]> {
  try {
    const posts = await postService.findAll();
    const firstPosts = posts.slice(0, 20);

    await AsyncStorage.setItem(POSTS_CACHE_KEY, JSON.stringify(firstPosts));

    return firstPosts;
  } catch (err) {
    const cachedPosts = await AsyncStorage.getItem(POSTS_CACHE_KEY);

    if (cachedPosts) {
      return JSON.parse(cachedPosts) as Post[];
    }

    if (err instanceof Error) {
      throw err;
    }

    throw new Error('Erro ao carregar publicações.');
  }
}

export function usePosts() {
  const query = useQuery<Post[], Error>({
    queryKey: ['posts'],
    queryFn: getPostsWithCache,
  });

  function reload() {
    void query.refetch();
  }

  return {
    posts: query.data ?? [],
    loading: query.isPending,
    error: query.isError ? query.error.message : '',
    isFetching: query.isFetching,
    reload,
  };
}