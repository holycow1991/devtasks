import { apiClient } from "@/lib/api-client";
import { ProjectList } from "../types/project.types";

export const getProjects = () => {
  return apiClient<ProjectList>("/projects");
};
