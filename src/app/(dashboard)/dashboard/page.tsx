"use client";

import { useCreateProject, useProjects } from "@/features/projects";
import { KanbanBoard } from "@/features/tasks/components/kanban-board";

export default function DashboardPage() {
  const { data: projects } = useProjects();
  const { mutate } = useCreateProject();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8">
      <section className="jira-panel">
        <div className="jira-toolbar">
          <div>
            <h1 className="jira-page-title text-3xl">Engineering Workspace</h1>
            <p className="jira-subtext mb-0">
              Manage projects and move issues through your workflow.
            </p>
          </div>

          <div className="jira-project-controls">
            <select
              className="jira-select"
              defaultValue={projects?.[0]?.id ?? ""}
            >
              {projects?.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
              {!projects?.length && <option value="">No projects yet</option>}
            </select>
            <button
              className="jira-button-primary"
              onClick={() => mutate("New Project")}
              type="button"
            >
              Create Project
            </button>
          </div>
        </div>
      </section>

      <KanbanBoard />
    </div>
  );
}
