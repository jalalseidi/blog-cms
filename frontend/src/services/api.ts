import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refresh_token');
        const response = await axios.post(`${API_URL}/token/refresh/`, {
          refresh: refreshToken,
        });

        localStorage.setItem('access_token', response.data.access);
        api.defaults.headers.common['Authorization'] = `Bearer ${response.data.access}`;

        return api(originalRequest);
      } catch (error) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login';
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials: { username: string; password: string }) =>
    axios.post(`${API_URL}/token/`, credentials),

  register: (userData: { username: string; email: string; password: string; password2: string; first_name?: string; last_name?: string }) =>
    axios.post(`${API_URL}/accounts/register/`, userData),

  getProfile: () => api.get('/accounts/profile/'),
  
  updateProfile: (data: { email: string; first_name?: string; last_name?: string }) =>
    api.patch('/accounts/profile/', data),

  changePassword: (data: { old_password: string; new_password: string; new_password2: string }) =>
    api.post('/accounts/change-password/', data),

  deleteAccount: () => api.delete('/accounts/delete/'),
};

export const postsAPI = {
  getAll: (params?: any) => api.get('/posts/', { params }),
  getBySlug: (slug: string) => api.get(`/posts/${slug}/`),
  create: (data: FormData) => api.post('/posts/', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  update: (slug: string, data: FormData) => api.put(`/posts/${slug}/`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  delete: (slug: string) => api.delete(`/posts/${slug}/`),
};

export const categoriesAPI = {
  getAll: () => api.get('/categories/'),
  getBySlug: (slug: string) => api.get(`/categories/${slug}/`),
};

export const tagsAPI = {
  getAll: () => api.get('/tags/'),
  getBySlug: (slug: string) => api.get(`/tags/${slug}/`),
};

export const commentsAPI = {
  getByPost: (postSlug: string) => api.get(`/posts/${postSlug}/comments/`),
  create: (data: { post: number; content: string }) => api.post('/comments/', data),
};

export default api;