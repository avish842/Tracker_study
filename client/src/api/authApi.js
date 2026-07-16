import api from './axios';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';

export const signInWithGoogle = async () => {
  const result = await signInWithPopup(auth, googleProvider);
  const idToken = await result.user.getIdToken();
  const { data } = await api.post('/auth/google', { idToken });
  return data;
};

export const refreshToken = async () => {
  const { data } = await api.post('/auth/refresh');
  return data;
};

export const getMe = async () => {
  const { data } = await api.get('/auth/me');
  return data;
};

export const logout = async () => {
  await auth.signOut();
  const { data } = await api.post('/auth/logout');
  return data;
};
