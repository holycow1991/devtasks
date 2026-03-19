import { getToken } from "@/features/auth/utils/token-storage"

export async function apiClient<T>(
    url: string,
    options?: RequestInit
): Promise<T> {
    const token = getToken();

    const res = await fetch(`/api${url}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
            ...options?.headers,
        },
    })

    if (!res.ok) {
        throw new Error("API error")
    }

    return res.json()
}