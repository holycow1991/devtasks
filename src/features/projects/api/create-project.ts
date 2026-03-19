import { apiClient } from "@/lib/api-client"
import { Project } from "../types/project.types"

export const createProject = (name: string) => {
    return apiClient<Project>("/projects", {
        method: "POST",
        body: JSON.stringify({ name })
    })
}