import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { onRequestLogged } from '../api/auth';
import { authService } from '../services/authService';
import {
  getApiBaseUrl,
  setApiBaseUrlOverride,
  getAxiosTimeout,
  setAxiosTimeout,
  getSkipAnimationsPreference,
  setSkipAnimationsPreference
} from '../config/env';

const DevContext = createContext(null);

export const DevProvider = ({ children }) => {
  const [requestLogs, setRequestLogs] = useState([]);
  const [theme, setTheme] = useState(() => localStorage.getItem('qa_theme') || 'dark');
  const [isBackendOnline, setIsBackendOnline] = useState(null);
  const [lastHealthCheck, setLastHealthCheck] = useState(null);
  const [backendUrl, setBackendUrlState] = useState(() => getApiBaseUrl());
  const [axiosTimeout, setAxiosTimeoutState] = useState(() => getAxiosTimeout());
  const [skipAnimations, setSkipAnimationsState] = useState(() => getSkipAnimationsPreference());
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Subscribe to Axios interceptor logs
  useEffect(() => {
    const unsubscribe = onRequestLogged((logEntry) => {
      setRequestLogs((prev) => [logEntry, ...prev.slice(0, 99)]); // Keep last 100 requests
    });
    return unsubscribe;
  }, []);

  // Sync Theme with document root HTML class
  useEffect(() => {
    localStorage.setItem('qa_theme', theme);
    if (theme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Backend Health Ping system (every 15s)
  const pingHealth = useCallback(async () => {
    try {
      await authService.pingBackend();
      setIsBackendOnline(true);
    } catch (err) {
      // Even if endpoint 404s or returns error status, if we receive an HTTP status from the backend, connection is reachable!
      if (err.response) {
        setIsBackendOnline(true);
      } else {
        setIsBackendOnline(false);
      }
    } finally {
      setLastHealthCheck(new Date().toLocaleTimeString());
    }
  }, []);

  useEffect(() => {
    pingHealth();
    const interval = setInterval(pingHealth, 15000);
    return () => clearInterval(interval);
  }, [pingHealth]);

  const updateBackendUrl = (newUrl) => {
    setApiBaseUrlOverride(newUrl);
    setBackendUrlState(getApiBaseUrl());
    pingHealth();
  };

  const updateTimeout = (ms) => {
    setAxiosTimeout(ms);
    setAxiosTimeoutState(ms);
  };

  const updateSkipAnimations = (skip) => {
    setSkipAnimationsPreference(skip);
    setSkipAnimationsState(skip);
  };

  const clearLogs = () => {
    setRequestLogs([]);
  };

  return (
    <DevContext.Provider
      value={{
        requestLogs,
        clearLogs,
        theme,
        toggleTheme,
        isBackendOnline,
        lastHealthCheck,
        pingHealth,
        backendUrl,
        updateBackendUrl,
        axiosTimeout,
        updateTimeout,
        skipAnimations,
        updateSkipAnimations,
        isHistoryOpen,
        setIsHistoryOpen,
        isSettingsOpen,
        setIsSettingsOpen
      }}
    >
      {children}
    </DevContext.Provider>
  );
};

export const useDev = () => {
  const context = useContext(DevContext);
  if (!context) throw new Error('useDev must be used within a DevProvider');
  return context;
};
