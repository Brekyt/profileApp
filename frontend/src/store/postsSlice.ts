import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  createPostApi,
  deletePostApi,
  getPostsApi,
  updatePostApi,
} from '../api/posts';

export interface PostImage {
  id: string;
  url: string;
}

export interface Post {
  id: string;
  text: string;
  userId: string;
  createdAt: string;
  images: PostImage[];
}

interface PostsState {
  items: Post[];
  total: number;
  loading: boolean;
  error: string | null;
}

const initialState: PostsState = { items: [], total: 0, loading: false, error: null };

const LIMIT = 5;

export const fetchPosts = createAsyncThunk(
  'posts/fetch',
  async (params: { offset: number; sort: string }, { rejectWithValue }) => {
    try {
      const res = await getPostsApi({ limit: LIMIT, ...params });
      return { ...res.data, offset: params.offset };
    } catch (e: any) {
      return rejectWithValue(e.response?.data?.message ?? 'Ошибка загрузки постов');
    }
  },
);

export const createPost = createAsyncThunk(
  'posts/create',
  async (payload: { text: string; images: File[] }, { rejectWithValue }) => {
    try {
      const res = await createPostApi(payload.text, payload.images);
      return res.data;
    } catch (e: any) {
      return rejectWithValue(e.response?.data?.message ?? 'Ошибка создания поста');
    }
  },
);

export const updatePost = createAsyncThunk(
  'posts/update',
  async (payload: { id: string; text: string }, { rejectWithValue }) => {
    try {
      const res = await updatePostApi(payload.id, payload.text);
      return res.data;
    } catch (e: any) {
      return rejectWithValue(e.response?.data?.message ?? 'Ошибка обновления поста');
    }
  },
);

export const deletePost = createAsyncThunk(
  'posts/delete',
  async (id: string, { rejectWithValue }) => {
    try {
      await deletePostApi(id);
      return id;
    } catch (e: any) {
      return rejectWithValue(e.response?.data?.message ?? 'Ошибка удаления поста');
    }
  },
);

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    resetPosts(state) {
      state.items = [];
      state.total = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.total = action.payload.total;
        // offset=0 — первая загрузка/смена сортировки, иначе — дозагрузка
        if (action.payload.offset === 0) {
          state.items = action.payload.posts;
        } else {
          state.items = [...state.items, ...action.payload.posts];
        }
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Новый пост — добавляем в начало списка
      .addCase(createPost.fulfilled, (state, action) => {
        state.items = [action.payload, ...state.items];
        state.total += 1;
      })
      // Обновлённый пост — заменяем в списке
      .addCase(updatePost.fulfilled, (state, action) => {
        const idx = state.items.findIndex((p) => p.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      // Удалённый пост — убираем из списка
      .addCase(deletePost.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload);
        state.total -= 1;
      });
  },
});

export const { resetPosts } = postsSlice.actions;
export default postsSlice.reducer;
