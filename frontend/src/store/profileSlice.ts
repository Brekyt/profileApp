import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { AxiosError } from 'axios';
import { getProfileApi, updateProfileApi, uploadAvatarApi } from '../api/users';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  birthDate: string | null;
  about: string | null;
  phone: string | null;
  avatarUrl: string | null;
}

interface ProfileState {
  data: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: ProfileState = { data: null, loading: false, error: null };

export const fetchProfile = createAsyncThunk('profile/fetch', async (_, { rejectWithValue }) => {
  try {
    const res = await getProfileApi();
    return res.data;
  } catch (e) {
    const err = e as AxiosError<{ message: string }>;
    return rejectWithValue(err.response?.data?.message ?? 'Ошибка загрузки профиля');
  }
});

export const updateProfile = createAsyncThunk(
  'profile/update',
  async (
    data: { firstName?: string; lastName?: string; birthDate?: string; about?: string; phone?: string },
    { rejectWithValue },
  ) => {
    try {
      const res = await updateProfileApi(data);
      return res.data;
    } catch (e) {
      const err = e as AxiosError<{ message: string }>;
      return rejectWithValue(err.response?.data?.message ?? 'Ошибка обновления профиля');
    }
  },
);

export const uploadAvatar = createAsyncThunk(
  'profile/uploadAvatar',
  async (file: File, { rejectWithValue }) => {
    try {
      const res = await uploadAvatarApi(file);
      return res.data;
    } catch (e) {
      const err = e as AxiosError<{ message: string }>;
      return rejectWithValue(err.response?.data?.message ?? 'Ошибка загрузки аватара');
    }
  },
);

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    const setLoading = (state: ProfileState) => {
      state.loading = true;
      state.error = null;
    };
    const setData = (state: ProfileState, action: { payload: User }) => {
      state.loading = false;
      state.data = action.payload;
    };
    const setError = (state: ProfileState, action: { payload: unknown }) => {
      state.loading = false;
      state.error = action.payload as string;
    };

    builder
      .addCase(fetchProfile.pending, setLoading)
      .addCase(fetchProfile.fulfilled, setData)
      .addCase(fetchProfile.rejected, setError)
      .addCase(updateProfile.pending, setLoading)
      .addCase(updateProfile.fulfilled, setData)
      .addCase(updateProfile.rejected, setError)
      .addCase(uploadAvatar.pending, setLoading)
      .addCase(uploadAvatar.fulfilled, setData)
      .addCase(uploadAvatar.rejected, setError);
  },
});

export default profileSlice.reducer;
