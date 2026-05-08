import AsyncStorage from '@react-native-async-storage/async-storage';
import { useQuery } from '@tanstack/react-query';

import { userService } from '../services/userService';
import { User } from '../types/user';

const USERS_CACHE_KEY = '@portal_academico:users';

async function getUsersWithCache(): Promise<User[]> {
  try {
    const users = await userService.findAll();

    await AsyncStorage.setItem(USERS_CACHE_KEY, JSON.stringify(users));

    return users;
  } catch (err) {
    const cachedUsers = await AsyncStorage.getItem(USERS_CACHE_KEY);

    if (cachedUsers) {
      return JSON.parse(cachedUsers) as User[];
    }

    if (err instanceof Error) {
      throw err;
    }

    throw new Error('Erro ao carregar usuários.');
  }
}

export function useUsers() {
  const query = useQuery<User[], Error>({
    queryKey: ['users'],
    queryFn: getUsersWithCache,
  });

  function reload() {
    void query.refetch();
  }

  return {
    users: query.data ?? [],
    loading: query.isPending,
    error: query.isError ? query.error.message : '',
    isFetching: query.isFetching,
    reload,
  };
}