"use client";

import { useParams } from "next/navigation";

export default function CreateProjectScheduleItemPage() {
  const { projectId } = useParams<{ projectId: string }>();

  return (
    <div className="p-8">
      <h1>Create project schedule item for {projectId}</h1>

      <div className="p-4 border rounded-box">
        <h3>Team</h3>

        <div className="flex flex-row justify-end">
          <button type="button" className="btn btn-primary btn-sm">
            Find talent
          </button>
        </div>
      </div>
    </div>
  );
}
