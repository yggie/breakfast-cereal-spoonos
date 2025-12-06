import { type NextRequest, NextResponse } from "next/server";
import { supabase } from "@/features/supabase";

export interface CreateProjectTaskRequest {
  name: string;
  projectId: string;
  description?: string;
}

export async function POST(req: NextRequest) {
  const data = (await req.json()) as CreateProjectTaskRequest;

  const { data: task } = await supabase
    .from("project_tasks")
    .insert({
      name: data.name,
      project_id: data.projectId,
      description: data.description,
    })
    .select("id")
    .single()
    .throwOnError();

  return NextResponse.json({ taskId: task.id }, { status: 201 });
}
