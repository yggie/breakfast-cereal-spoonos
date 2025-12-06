"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useParams } from "next/navigation";
import { supabase } from "@/features/supabase/supabase.client";

export default function ProjectTaskPage() {
  const { projectId, taskId } = useParams<{
    projectId: string;
    taskId: string;
  }>();
  const taskQuery = useQuery({
    queryKey: ["project-task", projectId, taskId],
    queryFn: async () => {
      const { data: task } = await supabase
        .from("project_tasks")
        .select()
        .eq("id", taskId)
        .single()
        .throwOnError();

      return task;
    },
  });

  return (
    <div className="p-8">
      <div className="breadcrumbs text-sm">
        <ul>
          <li>
            <Link href="/projects">Projects</Link>
          </li>
          <li>
            <Link href={`/project/${projectId}`}>{projectId}</Link>
          </li>
          <li>{taskQuery.data?.name || taskId}</li>
        </ul>
      </div>

      <h1>{taskQuery.data?.name}</h1>
    </div>
  );
}
