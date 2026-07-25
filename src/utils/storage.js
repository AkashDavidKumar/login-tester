const TOKEN_KEY = 'auth_qa_token';
const USER_KEY = 'auth_qa_user';
const REMEMBER_KEY = 'auth_qa_remember';

export const setStoredAuth = (token, user, remember = false) => {
  const storage = remember ? localStorage : sessionStorage;
  const oppositeStorage = remember ? sessionStorage : localStorage;

  // Clear opposite storage to avoid duplicate out-of-sync tokens
  oppositeStorage.removeItem(TOKEN_KEY);
  oppositeStorage.removeItem(USER_KEY);

  storage.setItem(TOKEN_KEY, token);
  if (user) {
    storage.setItem(USER_KEY, JSON.stringify(user));
  }
  localStorage.setItem(REMEMBER_KEY, remember ? 'true' : 'false');
};

export const getStoredToken = () => {
  return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY) || null;
};

export const getStoredUser = () => {
  const userStr = localStorage.getItem(USER_KEY) || sessionStorage.getItem(USER_KEY);
  if (!userStr) return null;
  try {
    return JSON.parse(userStr);
  } catch (e) {
    return null;
  }
};

export const getRememberMePreference = () => {
  return localStorage.getItem(REMEMBER_KEY) === 'true';
};

export const clearStoredAuth = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(USER_KEY);
};
