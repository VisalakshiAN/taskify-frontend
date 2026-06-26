import { createContext, useContext, useState } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(
    () => JSON.parse(sessionStorage.getItem('taskify_user') || 'null')
  );
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    setError('');
    try {
      const res = await authAPI.login(email, password);
      setCurrentUser(res.user);
      sessionStorage.setItem('taskify_user', JSON.stringify(res.user));
      return true;
    } catch (err) {
      setError(err.message || 'Invalid email or password');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password) => {
    setLoading(true);
    setError('');
    try {
      const res = await authAPI.register(name, email, password);
      setCurrentUser(res.user);
      sessionStorage.setItem('taskify_user', JSON.stringify(res.user));
      return true;
    } catch (err) {
      setError(err.message || 'Registration failed');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setCurrentUser(null);
    sessionStorage.removeItem('taskify_user');
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout, error, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}