import { StyleSheet, Text, View } from 'react-native';
import { Post } from '../types/post';

type PostCardProps = {
  post: Post;
};

const colors = {
  text: '#273043',
  secondary: '#9197AE',
  white: '#FFFFFF',
  border: '#D9DDE8',
};

export function PostCard({ post }: PostCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.id}>Post #{post.id}</Text>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.body}>{post.body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  id: {
    color: colors.secondary,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 8,
    textTransform: 'capitalize',
  },
  body: {
    color: colors.secondary,
    fontSize: 14,
    lineHeight: 21,
  },
});