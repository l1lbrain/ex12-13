import axios from 'axios';

// export const API_BASE = 'http://localhost:8080/api/admin';

export const adminApi = axios.create({
  baseURL: import.meta.env.VITE_API_ADMIN_BASE,
  timeout: 10000, // Ngắt kết nối sau 10 giây nếu không có phản hồi
  headers: {
    'Content-Type': 'application/json',
  }
});