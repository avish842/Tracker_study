import { createContext, useState, useEffect, useContext } from 'react';
import { authApi } from '../services/api';
import { useToast } from './ToastContext';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('gateToken');
      if (token) {
        try {
          const res = await authApi.getMe();
          setUser(res.data);
        } catch (err) {
          console.error('Failed to load user', err);
          localStorage.removeItem('gateToken');
        }
      }
      setLoading(false);
    };
    loadUser();
  }, []);

  const login = async (username, password) => {
    try {
      const res = await authApi.login({ username, password });
      localStorage.setItem('gateToken', res.data.token);
      setUser(res.data.user);
      addToast('Login successful', 'success');
      return true;
    } catch (err) {
      addToast(err.response?.data?.error || 'Login failed', 'error');
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('gateToken');
    setUser(null);
    addToast('Logged out successfully', 'info');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
