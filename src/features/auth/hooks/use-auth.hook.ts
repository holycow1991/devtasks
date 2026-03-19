import { useUser } from "./use-user.hook"

export const useAuth = () => {
    const { data: user, isLoading } = useUser();

    return {
        user,
        isLoading,
        isAuthenticated: !!user,
    }
}