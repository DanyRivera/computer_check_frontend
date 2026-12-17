import api from "../lib/axios";
import type { ApiResponse } from "../types/api";
import type { Ticket, ClosedTicketResponse, UpdatedPropsTicket, TicketFilters } from "../types/tickets";

export const openTicket = async (computerId: number) => {
    const { data } = await api.post<ApiResponse<Ticket>>('/tickets', {
        computer_id: computerId
    })
    return data;
}

export const closeTicket = async ({ ticketId, extra_cost = 0 }: { ticketId: number; extra_cost: number }) => {
    const { data } = await api.post<ApiResponse<ClosedTicketResponse>>(`/tickets/${ticketId}/close`, {
        extra_cost
    })
    return data;
}

export const updateTicket = async ({ ticketId, started_at, ended_at, extra_cost }: UpdatedPropsTicket) => {
    const { data } = await api.patch<ApiResponse<Ticket>>(`/tickets/${ticketId}`, {
        extra_cost,
        started_at,
        ended_at
    })
    return data;
}

export const getTickets = async (filters?: TicketFilters) => {
    const { data } = await api.get<ApiResponse<Ticket[]>>('/tickets', {
        params: filters
    })
    return data;
}

export const deleteTicket = async (ticketId: number) => {
    const { data } = await api.delete<ApiResponse>(`/tickets/${ticketId}`)
    return data;
}