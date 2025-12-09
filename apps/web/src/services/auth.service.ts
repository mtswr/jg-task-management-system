import type { LoginRequest, RegisterRequest, AuthResponse, RefreshTokenRequest } from '@repo/types';
import { apiClient } from './api';

export const authService = {
    async register(data: RegisterRequest): Promise<AuthResponse> {
        const response = await apiClient.post<AuthResponse>('/auth/register', data);
        return response.data;
    },

    async login(data: LoginRequest): Promise<AuthResponse> {
        const response = await apiClient.post<AuthResponse>('/auth/login', data);
        return response.data;
    },

    async refresh(data: RefreshTokenRequest): Promise<AuthResponse> {
        const response = await apiClient.post<AuthResponse>('/auth/refresh', data);
        return response.data;
    },
};
