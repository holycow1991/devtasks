import { apiClient } from "@/lib/api-client";
import { AuthResponse, LoginDto } from "../types/auth.types";

export const login = (data: LoginDto) => {
    return apiClient<AuthResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify(data)
    })
}