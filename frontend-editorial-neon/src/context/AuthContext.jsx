import { createContext, useContext, useMemo, useState } from 'react';
import { loginRequest } from '../api/auth';
import {
  getStoredToken,
  getStoredUser,
  removeStoredToken,
  removeStoredUser,
  setStoredToken,
  setStoredUser
} from '../utils/storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(getStoredToken());
  const [user, setUser] = useState(getStoredUser());
  const [authLoading, setAuthLoading] = useState(false);

  const isAuthenticated = Boolean(token && user);
  const isAdmin = user?.role === 'Admin';

  async function login(credentials) {
    setAuthLoading(true);
    try {
      const response = await loginRequest(credentials);
      setToken(response.token);
      setUser(response.user);
      setStoredToken(response.token);
      setStoredUser(response.user);
      return response;
    } finally {
      setAuthLoading(false);
    }
  }

  function logout() {
    setToken(null);
    setUser(null);
    removeStoredToken();
    removeStoredUser();
  }

  const value = useMemo(
    () => ({
      token,
      user,
      authLoading,
      isAuthenticated,
      isAdmin,
      login,
      logout
    }),
    [token, user, authLoading, isAuthenticated, isAdmin]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
