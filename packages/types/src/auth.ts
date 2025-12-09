export interface User {
    id: string;
    email: string;
    username: string;
}

export interface AuthResponse {
    access_token: string;
    refresh_token: string;
    user: User;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    username: string;
    password: string;
}

export interface RefreshTokenRequest {
    refresh_token: string;
}
