export type ApiResponse<T = undefined> = {
    ccess: boolean;
    message: string;
    data: T;
}; 