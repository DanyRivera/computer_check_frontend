export type ComputerStatus = "free" | "in_use" | "disabled";

export type Computer = {
    id: number;
    number: number;
    status: ComputerStatus;
    created_at: string;
    updated_at: string;
    active_ticket_id: number | null;
    active_ticket_extra_cost: string | null;
};

export type ComputerForm = {
    number: number;
    status: "free" | "disabled";
};