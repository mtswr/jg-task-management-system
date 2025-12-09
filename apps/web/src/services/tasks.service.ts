import type { Task, CreateTaskRequest, UpdateTaskRequest, Comment, CreateCommentRequest } from '@repo/types';
import { apiClient } from './api';

interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: string;
    size: string;
}

export const tasksService = {
    async getTasks(page = 1, size = 10): Promise<PaginatedResponse<Task>> {
        const response = await apiClient.get<PaginatedResponse<Task>>('/tasks', {
            params: { page, size },
        });
        return response.data;
    },

    async getTask(id: string): Promise<Task> {
        const response = await apiClient.get<Task>(`/tasks/${id}`);
        return response.data;
    },

    async createTask(data: CreateTaskRequest): Promise<Task> {
        const response = await apiClient.post<Task>('/tasks', data);
        return response.data;
    },

    async updateTask(id: string, data: UpdateTaskRequest): Promise<Task> {
        const response = await apiClient.put<Task>(`/tasks/${id}`, data);
        return response.data;
    },

    async deleteTask(id: string): Promise<void> {
        await apiClient.delete(`/tasks/${id}`);
    },

    async getComments(taskId: string, page = 1, size = 10): Promise<PaginatedResponse<Comment>> {
        const response = await apiClient.get<PaginatedResponse<Comment>>(`/tasks/${taskId}/comments`, {
            params: { page, size },
        });
        return response.data;
    },

    async createComment(taskId: string, data: CreateCommentRequest): Promise<Comment> {
        const response = await apiClient.post<Comment>(`/tasks/${taskId}/comments`, data);
        return response.data;
    },
};
