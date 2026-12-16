export type ComputerStatus = "free" | "in_use" | "disabled";

export type Computer = {
    id: number;
    number: number;
    status: ComputerStatus;
    created_at: string;
    updated_at: string;
};

export type ComputerForm = {
    number: number;
    status: "free" | "disabled";
};