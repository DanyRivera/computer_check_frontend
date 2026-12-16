import { useQuery } from "@tanstack/react-query";
import { getUser } from "../api/auth.api";

export const useUser = () => {
    const token = localStorage.getItem("token");

    return useQuery({
        queryKey: ["user"],
        queryFn: getUser,
        enabled: Boolean(token),
        retry: false,
        staleTime: 1000 * 60 * 5, // 5 min en caché sin volver a consultar /auth/profile
    });
};   