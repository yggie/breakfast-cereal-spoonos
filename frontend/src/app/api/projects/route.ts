import { type NextRequest, NextResponse } from "next/server";
import { supabase } from "@/features/supabase";

interface CreateProjectRequest {
  name: string;
}

export async function POST(req: NextRequest) {
  await new Promise((r) => setTimeout(r, 1000));

  const data = (await req.json()) as CreateProjectRequest;

  const {
    data: { id: projectId },
  } = await supabase
    .from("projects")
    .insert({
      name: data.name,
    })
    .select("id")
    .single()
    .throwOnError();

  return NextResponse.json({ projectId: projectId }, { status: 201 });
}
