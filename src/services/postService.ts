import { api } from './api';
import { CreatedPostResponse, CreatePostPayload, Post } from '../types/post';

export const postService = {
  async findAll(): Promise<Post[]> {
    const response = await api.get<Post[]>('/posts');
    return response.data;
  },

  async findByUserId(userId: number): Promise<Post[]> {
    const response = await api.get<Post[]>(`/posts?userId=${userId}`);
    return response.data;
  },

  async create(payload: CreatePostPayload): Promise<CreatedPostResponse> {
    const response = await api.post<CreatedPostResponse>('/posts', payload);
    return response.data;
  },
};