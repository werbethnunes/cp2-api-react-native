import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { ErrorMessage } from '../components/ErrorMessage';
import { postService } from '../services/postService';
import { CreatedPostResponse, CreatePostPayload } from '../types/post';

const colors = {
  background: '#0D1117',
  surface: '#161B22',
  surfaceLight: '#21262D',
  border: '#30363D',
  text: '#F0F6FC',
  muted: '#9197AE',
  accent: '#F02D3A',
  success: '#2EA043',
};

export function CreatePostScreen() {
  const [title, setTitle] = useState<string>('');
  const [body, setBody] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [createdPost, setCreatedPost] = useState<CreatedPostResponse | null>(
    null
  );

  async function handleCreatePost() {
    try {
      setError('');
      setCreatedPost(null);

      if (!title.trim() || !body.trim()) {
        setError('Preencha o título e o conteúdo antes de continuar.');
        return;
      }

      setLoading(true);

      const payload: CreatePostPayload = {
        title: title.trim(),
        body: body.trim(),
        userId: 1,
      };

      const response = await postService.create(payload);

      setCreatedPost(response);
      setTitle('');
      setBody('');
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Não foi possível criar o post.';

      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardArea}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Novo comunicado</Text>
            <Text style={styles.subtitle}>Cadastre uma nova publicação</Text>
          </View>

          <View style={styles.formCard}>
            <Text style={styles.label}>Título</Text>
            <TextInput
              style={styles.input}
              placeholder="Digite o título"
              placeholderTextColor={colors.muted}
              value={title}
              onChangeText={setTitle}
            />

            <Text style={styles.label}>Conteúdo</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Digite o conteúdo"
              placeholderTextColor={colors.muted}
              value={body}
              onChangeText={setBody}
              multiline
              textAlignVertical="top"
            />

            <Pressable
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleCreatePost}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {loading ? 'Enviando...' : 'Criar comunicado'}
              </Text>
            </Pressable>
          </View>

          {!!error && (
            <View style={styles.feedbackArea}>
              <ErrorMessage message={error} />
            </View>
          )}

          {createdPost && (
            <View style={styles.successCard}>
              <Text style={styles.successTitle}>Comunicado criado</Text>
              <Text style={styles.successText}>ID: {createdPost.id}</Text>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardArea: {
    flex: 1,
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
  formCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 22,
    padding: 18,
  },
  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.surfaceLight,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 14,
    color: colors.text,
    fontSize: 15,
    marginBottom: 16,
  },
  textArea: {
    minHeight: 130,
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
    borderColor: colors.success,
    borderRadius: 18,
    padding: 18,
    marginTop: 16,
  },
  successTitle: {
    color: colors.success,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 6,
  },
  successText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
});