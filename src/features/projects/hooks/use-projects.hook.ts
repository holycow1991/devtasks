import { queryKeys } from "@/lib/query-keys"
import { useQuery } from "@tanstack/react-query"
import { getProjects } from "../api/get-projects"

export const useProjects = () => {
    return useQuery({
        queryKey: queryKeys.projects.list(),
        queryFn: getProjects,
    })
}