import { apiClient } from "@/lib/api-client"

export const getMe = () => {
    return apiClient("/auth/me");
}