import { apiClient } from "@/lib/api-client";
import { AuthResponse, RegisterDto } from "../types/auth.types";

export const register = async (data: RegisterDto) => {
  return apiClient<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
};
