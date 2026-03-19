import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProject } from "../api/create-project";
import { queryKeys } from "@/lib/query-keys";
import { Project } from "../types/project.types";

export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProject,
    //TODO REmove flickering
    onMutate: async (name: string) => {
      await queryClient.cancelQueries({
        queryKey: queryKeys.projects.list(),
      });

      const previousProjects = queryClient.getQueryData<Project[]>(
        queryKeys.projects.list(),
      );

      const optimisticProject: Project = {
        id: "temp-id",
        name,
        createdAt: new Date().toISOString(),
      };

      queryClient.setQueryData<Project[]>(
        queryKeys.projects.list(),
        (old = []) => [...old, optimisticProject],
      );

      return { previousProjects };
    },

    onError: (_err, _variables, context) => {
      if (context?.previousProjects) {
        queryClient.setQueryData(
          queryKeys.projects.list(),
          context.previousProjects,
        );
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.projects.list(),
      });
    },
  });
}
