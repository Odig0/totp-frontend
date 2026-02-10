import axios from 'axios';
import type { AuthResponse, Service, OTPResponse } from '../types';

const API_URL = 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para agregar el token a todas las peticiones
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/register', { email, password });
    return response.data;
  },

  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/login', { email, password });
    return response.data;
  },
};

export const servicesAPI = {
  getServices: async (): Promise<Service[]> => {
    const response = await api.get<string[] | Service[]>('/services');
    // Si la API devuelve un array de strings, convertirlo a objetos Service
    const data = response.data;
    if (Array.isArray(data) && data.length > 0) {
      if (typeof data[0] === 'string') {
        return (data as string[]).map((name) => ({ name }));
      }
    }
    return data as Service[];
  },

  createService: async (name: string, secret: string): Promise<Service> => {
    const response = await api.post<Service>('/services', { name, secret });
    return response.data;
  },

  getOTP: async (name: string): Promise<OTPResponse> => {
    const response = await api.get<OTPResponse>(`/services/${name}/otp`);
    return response.data;
  },

  deleteService: async (name: string): Promise<void> => {
    await api.delete(`/services/${name}`);
  },
};

export default api;
