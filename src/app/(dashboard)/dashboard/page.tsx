"use client";

import { useCreateProject, useProjects } from "@/features/projects";

export default function DashboardPage() {
  const { data: projects } = useProjects();
  const { mutate } = useCreateProject();

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8">
      <section className="jira-panel">
        <div className="jira-toolbar">
          <div>
            <h1 className="jira-page-title text-3xl">Projects</h1>
            <p className="jira-subtext mb-0">
              Track active workstreams and create new projects.
            </p>
          </div>
          <button
            className="jira-button-primary"
            onClick={() => mutate("New Project")}
            type="button"
          >
            Create Project
          </button>
        </div>

        <ul className="jira-list">
          {projects?.map((p) => (
            <li className="jira-list-item" key={p.id}>
              <span>{p.name}</span>
              <span className="jira-badge">ACTIVE</span>
            </li>
          ))}
          {!projects?.length && (
            <li className="jira-list-item">No projects yet.</li>
          )}
        </ul>
      </section>
    </div>
  );
}
