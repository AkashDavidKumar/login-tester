export const DEFAULT_API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';

export const getApiBaseUrl = () => {
  const customUrl = localStorage.getItem('qa_backend_url');
  if (customUrl && customUrl.trim() !== '') {
    return customUrl.trim();
  }
  return DEFAULT_API_BASE_URL;
};

export const setApiBaseUrlOverride = (url) => {
  if (url && url.trim() !== '') {
    localStorage.setItem('qa_backend_url', url.trim());
  } else {
    localStorage.removeItem('qa_backend_url');
  }
};

export const getAxiosTimeout = () => {
  const timeout = localStorage.getItem('qa_axios_timeout');
  return timeout ? parseInt(timeout, 10) : 5000;
};

export const setAxiosTimeout = (ms) => {
  localStorage.setItem('qa_axios_timeout', ms.toString());
};

export const getSkipAnimationsPreference = () => {
  return localStorage.getItem('qa_skip_animations') === 'true';
};

export const setSkipAnimationsPreference = (skip) => {
  localStorage.setItem('qa_skip_animations', skip ? 'true' : 'false');
};
