
export type Ticket = {
    id: number;
    internet_cost: string | null;
    extra_cost: string;
    started_at: string;
    ended_at: string | null;
    edited: boolean;
    computer_id: number;
    created_at: string;
    updated_at: string;
    computer_number?: number;
}

export type ClosedTicketResponse = Ticket & {
    minutes: number;
    total_cost: number;
};

export type UpdatedPropsTicket = {
    ticketId: number;
    started_at?: string,
    ended_at?: string,
    extra_cost?: number;
}

export type TicketFilters = {
    from?: string;
    to?: string;
    status?: "open" | "closed";
    computer_id?: number;
}