import { useQuery } from "@tanstack/react-query"
import { getMe } from "../api/get-me"
import { queryKeys } from "@/lib/query-keys"

export const useUser = () => {
    return useQuery({
        queryKey: queryKeys.auth.user,
        queryFn: getMe,
    })
}