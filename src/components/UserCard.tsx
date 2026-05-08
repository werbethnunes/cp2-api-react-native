import { Pressable, StyleSheet, Text, View } from 'react-native';
import { User } from '../types/user';

type UserCardProps = {
  user: User;
  onPress?: () => void;
};

const colors = {
  text: '#273043',
  secondary: '#9197AE',
  white: '#FFFFFF',
  accent: '#F02D3A',
  border: '#D9DDE8',
};

export function UserCard({ user, onPress }: UserCardProps) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{user.name.charAt(0)}</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
        <Text style={styles.username}>@{user.username}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    flexDirection: 'row',
    gap: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '800',
  },
  content: {
    flex: 1,
    gap: 4,
  },
  name: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
  },
  email: {
    color: colors.secondary,
    fontSize: 14,
  },
  username: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
  },
});