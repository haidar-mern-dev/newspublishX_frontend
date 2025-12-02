import axios from 'axios';

const serverClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 30000, // 30 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor
serverClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Add retry count to track retries
    config.retryCount = config.retryCount || 0;
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor with retry logic
serverClient.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const { config } = error;
    
    // Handle 401 Unauthorized
    if (error.response && error.response.status === 401) {
      console.log('401 Unauthorized error, logging out and redirecting to login page...');

      // Save the current route (before redirecting to login)
      sessionStorage.setItem('redirectAfterLogin', window.location.pathname);

      // Clear the token and other sensitive data
      localStorage.removeItem('token');
      localStorage.removeItem('userId');

      // Redirect to login page (conventional approach)
      window.location.href = '/login';

      return Promise.reject(error);
    }

    // Retry logic for network errors and 5xx errors
    const shouldRetry = (
      !error.response || // Network error
      error.response.status >= 500 || // Server error
      error.code === 'ECONNABORTED' // Timeout
    );

    const maxRetries = 2; // Maximum 2 retries
    const retryDelay = Math.pow(2, config.retryCount) * 1000; // Exponential backoff: 1s, 2s, 4s

    if (shouldRetry && config.retryCount < maxRetries) {
      config.retryCount += 1;
      
      console.warn(`API call failed, retrying... (${config.retryCount}/${maxRetries})`, {
        url: config.url,
        error: error.message,
        retryAfter: `${retryDelay}ms`
      });

      // Wait before retry with exponential backoff
      await new Promise(resolve => setTimeout(resolve, retryDelay));
      
      return serverClient.request(config);
    }

    // Log final failure after all retries
    if (config.retryCount >= maxRetries) {
      console.error(`API call failed after ${maxRetries} retries:`, {
        url: config.url,
        error: error.message,
        status: error.response?.status
      });
    }

    return Promise.reject(error);
  }
);

export default serverClient;
