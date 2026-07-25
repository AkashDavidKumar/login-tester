import axios from 'axios';
import { getApiBaseUrl, getAxiosTimeout } from '../config/env';
import { getStoredToken } from '../utils/storage';
import { generateCurl } from '../utils/curlGenerator';

// Event listeners for request history panel
const requestListeners = [];
export const onRequestLogged = (callback) => {
  requestListeners.push(callback);
  return () => {
    const idx = requestListeners.indexOf(callback);
    if (idx !== -1) requestListeners.splice(idx, 1);
  };
};

const notifyRequestLogged = (logEntry) => {
  requestListeners.forEach((fn) => {
    try {
      fn(logEntry);
    } catch (e) {
      console.error('Error notifying log listener:', e);
    }
  });
};

const api = axios.create();

// Dynamically set Base URL & Timeout on every request
api.interceptors.request.use(
  (config) => {
    const baseUrl = getApiBaseUrl();
    const timeout = getAxiosTimeout();

    config.baseURL = baseUrl;
    config.timeout = timeout;

    // Attach Authorization header if token exists
    const token = getStoredToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Attach start metadata for latency calculation
    config.metadata = { startTime: new Date() };

    const fullUrl = `${config.baseURL.replace(/\/$/, '')}/${config.url.replace(/^\//, '')}`;
    const curlCmd = generateCurl(config.method || 'GET', fullUrl, config.headers, config.data);

    // Formatted Console Logging for Developers
    console.group(`🚀 API Request [${(config.method || 'GET').toUpperCase()}] ${fullUrl}`);
    console.log('⏰ Timestamp:', new Date().toISOString());
    console.log('🔗 URL:', fullUrl);
    console.log('📋 Headers:', config.headers);
    console.log('📦 Payload:', config.data || '(None)');
    console.log('💻 cURL Command:\n' + curlCmd);
    console.groupEnd();

    config.metadata.curl = curlCmd;
    config.metadata.fullUrl = fullUrl;

    return config;
  },
  (error) => {
    console.error('❌ Request Initialization Error:', error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    const endTime = new Date();
    const startTime = response.config.metadata?.startTime || endTime;
    const latency = endTime - startTime;
    const fullUrl = response.config.metadata?.fullUrl || response.config.url;
    const curl = response.config.metadata?.curl || '';

    // Formatted Console Logging for Developers
    console.group(`✅ API Response [${response.status}] ${fullUrl} (${latency}ms)`);
    console.log('⏱️ Latency:', `${latency}ms`);
    console.log('📊 Status Code:', response.status);
    console.log('📄 Response Headers:', response.headers);
    console.log('📦 Data Body:', response.data);
    console.groupEnd();

    const logEntry = {
      id: Date.now() + Math.random().toString(36).substr(2, 4),
      timestamp: new Date().toLocaleTimeString(),
      isoTimestamp: new Date().toISOString(),
      method: (response.config.method || 'GET').toUpperCase(),
      url: fullUrl,
      endpoint: response.config.url,
      status: response.status,
      statusText: response.statusText || 'OK',
      latency,
      headers: response.config.headers,
      payload: response.config.data ? (typeof response.config.data === 'string' ? JSON.parse(response.config.data) : response.config.data) : null,
      response: response.data,
      curl,
      error: null
    };

    notifyRequestLogged(logEntry);
    return response;
  },
  (error) => {
    const endTime = new Date();
    const startTime = error.config?.metadata?.startTime || endTime;
    const latency = endTime - startTime;
    const fullUrl = error.config?.metadata?.fullUrl || error.config?.url || 'Unknown Endpoint';
    const curl = error.config?.metadata?.curl || '';

    const status = error.response?.status || (error.code === 'ECONNABORTED' ? 'TIMEOUT' : 'NETWORK_OFFLINE');
    const statusText = error.response?.statusText || error.message || 'Error';
    const responseData = error.response?.data || null;

    console.group(`❌ API Error [${status}] ${fullUrl} (${latency}ms)`);
    console.log('⏱️ Latency:', `${latency}ms`);
    console.log('📊 Status Code:', status);
    console.log('⚠️ Error Message:', error.message);
    console.log('📦 Backend Error Response:', responseData || 'No response body');
    console.groupEnd();

    const logEntry = {
      id: Date.now() + Math.random().toString(36).substr(2, 4),
      timestamp: new Date().toLocaleTimeString(),
      isoTimestamp: new Date().toISOString(),
      method: (error.config?.method || 'GET').toUpperCase(),
      url: fullUrl,
      endpoint: error.config?.url || 'N/A',
      status: status,
      statusText: statusText,
      latency,
      headers: error.config?.headers || {},
      payload: error.config?.data ? (typeof error.config.data === 'string' ? JSON.parse(error.config.data) : error.config.data) : null,
      response: responseData,
      curl,
      error: {
        message: error.message,
        code: error.code,
        backendMessage: responseData?.message || responseData?.error || responseData?.errors || null
      }
    };

    notifyRequestLogged(logEntry);
    return Promise.reject(error);
  }
);

export default api;
