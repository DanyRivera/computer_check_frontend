import api from "../lib/axios"
import type { ApiResponse } from "../types/api"
import type { LoginCredentials, User } from "../types/login"

export const login = async (credentials: LoginCredentials) => {
    const { data } = await api.post<ApiResponse<{ jwt: string }>>('/auth/login', credentials);
    return data
}

export const getUser = async () => {
    const { data } = await api.get<ApiResponse<User>>('/auth/profile');
    return data
}