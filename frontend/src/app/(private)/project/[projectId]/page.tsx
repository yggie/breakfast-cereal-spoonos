"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useModal } from "@/design/modals";
import { CreateProjectTaskModal } from "@/features/project-tasks/CreateProjectTaskModal";
import { supabase } from "@/features/supabase/supabase.client";

export default function ProjectPage() {
  const { projectId } = useParams<{ projectId: string }>();

  const projectQuery = useQuery({
    queryKey: ["project", projectId],
    queryFn: async () => {
      const { data: project } = await supabase
        .from("projects")
        .select()
        .eq("id", projectId)
        .single()
        .throwOnError();

      return project;
    },
  });

  const projectTasksQuery = useQuery({
    queryKey: ["project-tasks", projectId],
    queryFn: async () => {
      const { data: tasks } = await supabase
        .from("project_tasks")
        .select()
        .eq("project_id", projectId)
        .throwOnError();

      return tasks;
    },
  });

  const createTaskModal = useModal(CreateProjectTaskModal);

  console.log("project", projectQuery.status, projectQuery.data);

  return (
    <div className="p-8">
      <div className="breadcrumbs text-sm">
        <ul>
          <li>
            <Link href="/projects">Projects</Link>
          </li>
          <li>{projectQuery.data?.name || projectId}</li>
        </ul>
      </div>

      <h1 className="font-bold mb-4">{projectQuery.data?.name}</h1>

      <div className="p-4 border rounded-box flex flex-row justify-end gap-2">
        <Link href={`/project/${projectId}/schedule`} className="btn btn-sm">
          View schedule
        </Link>

        <button
          type="button"
          className="btn btn-sm btn-primary"
          onClick={() => {
            createTaskModal.show({ projectId });
          }}
        >
          Add task
        </button>
      </div>

      <ul className="flex flex-row flex-wrap gap-2">
        {projectTasksQuery.data?.map((task) => (
          <li key={task.id}>{task.name}</li>
        ))}
      </ul>

      <div className="border p-4 rounded-box mt-8">
        <h3>Project Team</h3>

        <div className="flex flex-row justify-end">
          <button type="button" className="btn btn-primary btn-sm">
            Find talent
          </button>
        </div>
      </div>
    </div>
  );
}
