import { useCallback } from 'react';
import { useMutation } from '@tanstack/react-query';
import { signInWithGoogle, logout as logoutApi } from '../api/authApi';
import useAuthStore from '../store/authStore';
import toast from 'react-hot-toast';

export function useAuth() {
  const { user, isAuthenticated, isLoading, login, logout: logoutStore } = useAuthStore();

  const loginMutation = useMutation({
    mutationFn: signInWithGoogle,
    onSuccess: (data) => {
      login(data.user, data.accessToken);
      toast.success(`Welcome back, ${data.user.name || 'learner'}!`);
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || 'Failed to sign in');
    },
  });

  const logoutMutation = useMutation({
    mutationFn: logoutApi,
    onSuccess: () => {
      logoutStore();
      toast.success('Signed out successfully');
    },
    onError: () => {
      logoutStore();
    },
  });

  const signIn = useCallback(() => {
    loginMutation.mutate();
  }, [loginMutation]);

  const signOut = useCallback(() => {
    logoutMutation.mutate();
  }, [logoutMutation]);

  return {
    user,
    isAuthenticated,
    isLoading,
    signIn,
    signOut,
    isSigningIn: loginMutation.isPending,
    isSigningOut: logoutMutation.isPending,
  };
}

export default useAuth;
