export const queryKeys = {
  auth: {
    user: ["auth-user"] as const,
  },

  tasks: {
    all: ["tasks"] as const,
    lists: () => [...queryKeys.tasks.all, "list"] as const,
    list: (projectId: string) =>
      [...queryKeys.tasks.lists(), projectId] as const,

    details: () => [...queryKeys.tasks.all, "detail"] as const,
    detail: (taskId: string) =>
      [...queryKeys.tasks.details(), taskId] as const,
  },

  projects: {
    all: ["projects"] as const,
    list: () => [...queryKeys.projects.all, "list"] as const,
  },
}