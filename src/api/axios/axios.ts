import axios from 'axios';

const api = axios.create({
  baseURL: 'https://notehub-public.goit.study/api',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
    accept: 'application/json',
    Authorization: `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN}`,
  },
});

export default api;
