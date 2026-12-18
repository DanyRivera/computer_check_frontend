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

export const updateUser = async ({name, email} : {name:string; email: string;}) => {
    const { data } = await api.patch<ApiResponse>('/auth/profile', {
        name,
        email
    });
    return data
}

export const updateUserPassword = async ({currentPassword, newPassword} : {currentPassword: string; newPassword:string}) => {
    const { data } = await api.patch<ApiResponse>('/auth/update-password', {
        currentPassword,
        newPassword
    });
    return data
}