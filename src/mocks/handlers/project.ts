import { Project, ProjectList } from "@/features/projects/types/project.types";
import { http, HttpResponse } from "msw";
import { v4 } from "uuid";

const projectsDb: ProjectList = [
  { id: v4(), name: "Example project", createdAt: new Date().toISOString() },
];

export const projectHandlers = [
  http.get("/api/projects", () => {
    return HttpResponse.json(projectsDb);
  }),

  http.post<never, { name: string }, Project | string>(
    "/api/projects",
    async ({ request }) => {
      const { name } = await request.clone().json();
      if (!name) {
        return new HttpResponse("Project name is required", { status: 400 });
      }

      const newProject: Project = {
        id: v4(),
        name,
        createdAt: new Date().toISOString(),
      };

      projectsDb.push(newProject);

      return HttpResponse.json(newProject);
    },
  ),
];
