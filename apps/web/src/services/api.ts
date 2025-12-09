import axios, { type AxiosInstance, type AxiosError } from 'axios';

class ApiClient {
    private client: AxiosInstance;

    constructor() {
        const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

        this.client = axios.create({
            baseURL,
            headers: {
                'Content-Type': 'application/json',
            },
            timeout: 10000,
        });

        this.client.interceptors.request.use(
            (config) => {
                const token = localStorage.getItem('token');
                if (token) {
                    config.headers.Authorization = `Bearer ${token}`;
                }
                return config;
            },
            (error) => Promise.reject(error)
        );

        this.client.interceptors.response.use(
            (response) => response,
            (error: AxiosError) => {
                if (error.response?.status === 401) {
                    // Token expired or invalid
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    window.location.href = '/login';
                }
                return Promise.reject(error);
            }
        );
    }

    get instance(): AxiosInstance {
        return this.client;
    }
}

export const apiClient = new ApiClient().instance;
