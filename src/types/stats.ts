export type StatsFilters = {
    from?: string;
    to?: string;
}

export type StatsSummary = {
    total_sessions: number;
    internet_revenue: number;
    extra_revenue: number;
    total_revenue: number;
    avg_duration_minutes: number;
    edited_tickets: number;
}

export type StatsByHour = {
    hour: number;
    sessions: number;
    total_revenue: number;
}

export type StatsByDay = {
    day_of_week: number;
    sessions: number;
    internet_revenue: number;
    extra_revenue: number;
    total_revenue: number;
}

export type StatsByComputer = {
    computer_id: number;
    computer_number: number;
    sessions: number;
    total_minutes: number;
    internet_revenue: number;
    extra_revenue: number;
    total_revenue: number;
}