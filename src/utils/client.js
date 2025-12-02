import Axios from 'axios';

const client = Axios.create({
  responseType: 'json',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`; // Include the token in the Authorization header
  }
  return config;
});

client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.log('401 Unauthorized error, redirecting to login page...');

      // Clear the token and other sensitive data
      localStorage.removeItem('token');
      localStorage.removeItem('userId');
      window.location.href = '/login'; // or use history.push('/login') if within a React component

      // Redirect to login page or show a login modal
      // If using react-router

      // Optionally, you can return a rejected promise if you want to handle it further
      return Promise.reject(error);
    }

    // Handle other errors
    return Promise.reject(error);
  }
);

export default client;

export function saveNewsIdForUser(userId, newsId) {
  const key = `newsIds_${userId}`;
  const existing = JSON.parse(localStorage.getItem(key) || '[]');
  if (!existing.includes(newsId)) {
    existing.push(newsId);
    localStorage.setItem(key, JSON.stringify(existing));
  }
}

// Get newsIds for a user
export function getNewsIdsForUser(userId) {
  const key = `newsIds_${userId}`;
  return JSON.parse(localStorage.getItem(key) || '[]');
}

export function removeNewsIdForUser(userId, newsId) {
  const key = `newsIds_${userId}`;
  const existing = JSON.parse(localStorage.getItem(key) || '[]');
  const updated = existing.filter(id => id !== newsId);
  localStorage.setItem(key, JSON.stringify(updated));
}
