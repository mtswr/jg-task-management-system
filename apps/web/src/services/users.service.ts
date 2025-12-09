import { apiClient } from './api';
import type { User } from '@repo/types';

export const usersService = {
    async getUsers(): Promise<User[]> {
        const response = await apiClient.get<User[]>('/auth/users');
        return response.data;
    },
};
