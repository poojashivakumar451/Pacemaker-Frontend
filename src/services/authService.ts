import apiClient from '@/lib/apiClient';

export interface AuthResponse {
  token: string;
  name: string;
  role: string;
}

export interface LoginRequest {
  email: string;
  password?: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password?: string;
  phone?: string;
  role: string;
}

export const authService = {
  async login(payload: LoginRequest): Promise<AuthResponse> {
    const { data } = await apiClient.post<AuthResponse>('/auth/login', payload);
    
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', data.token);
      localStorage.setItem('currentUser', data.name);
      localStorage.setItem('userRole', data.role.toLowerCase());
      localStorage.setItem('currentUserEmail', payload.email);
    }
    
    return data;
  },

  async register(payload: RegisterRequest): Promise<string> {
    const { data } = await apiClient.post<string>('/auth/register', {
        ...payload,
        username: payload.email // many backends use email as username
    });
    return data;
  },

  logout() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('currentUser');
      localStorage.removeItem('userRole');
      localStorage.removeItem('currentUserEmail');
      window.location.href = '/login';
    }
  }
};
