import React, { createContext, useContext, useState, useEffect } from 'react';
import { getStoredToken, getStoredUser, setStoredAuth, clearStoredAuth } from '../utils/storage';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => getStoredToken());
  const [user, setUser] = useState(() => getStoredUser());
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Sync state if stored token changes
    const stored = getStoredToken();
    if (stored && !token) {
      setToken(stored);
      setUser(getStoredUser());
    }
  }, [token]);

  const loginSuccess = (newToken, userData, remember = false) => {
    setToken(newToken);
    setUser(userData || { email: 'user@example.com', role: 'editor' });
    setStoredAuth(newToken, userData, remember);
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await authService.logout();
    } catch (err) {
      console.warn('Logout error:', err);
    } finally {
      clearStoredAuth();
      setToken(null);
      setUser(null);
      setIsLoading(false);
    }
  };

  const updateUser = (updatedUserData) => {
    setUser(updatedUserData);
    if (token) {
      setStoredAuth(token, updatedUserData);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated: !!token,
        isLoading,
        setIsLoading,
        loginSuccess,
        logout,
        updateUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
