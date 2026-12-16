import api from "../lib/axios";
import type { ComputerForm, Computer } from "../types/computers";
import type { ApiResponse } from "../types/api";

export const createComputer = async (dataComputer: ComputerForm) => {
    const {data} = await api.post<ApiResponse<Computer>>('/computers', dataComputer)
    return data;
}

export const getComputers = async () => {
    const {data} = await api.get<ApiResponse<Computer[]>>('/computers')
    return data;
}

export const updateComputer = async (id: number, dataComputer: ComputerForm) => {
    const {data} = await api.patch<ApiResponse<Computer>>(`/computers/${id}`, dataComputer)
    return data;
}

export const deleteComputer = async (id: number) => {
    const {data} = await api.delete<ApiResponse>(`/computers/${id}`)
    return data;
}