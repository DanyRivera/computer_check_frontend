import api from "../lib/axios";

import type { ApiResponse } from "../types/api";
import type { StatsFilters, StatsSummary, StatsByHour, StatsByDay, StatsByComputer } from "../types/stats";

export const getStatsSummary = async (filters: StatsFilters) => {
    const { data } = await api.get<ApiResponse<StatsSummary>>('/stats/summary', {
        params: filters
    })
    return data;
}

export const getStatsByHour = async (filters: StatsFilters) => {
    const { data } = await api.get<ApiResponse<StatsByHour[]>>('/stats/by-hour', {
        params: filters
    })
    return data;
}

export const getStatsByDay = async (filters: StatsFilters) => {
    const { data } = await api.get<ApiResponse<StatsByDay[]>>('/stats/by-day', {
        params: filters
    })
    return data;
}

export const getStatsByComputer = async (filters: StatsFilters) => {
    const { data } = await api.get<ApiResponse<StatsByComputer[]>>('/stats/by-computer', {
        params: filters
    })
    return data;
}

