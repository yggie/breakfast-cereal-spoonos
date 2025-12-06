"use client";

import Link from "next/link";
import { useModal } from "@/design/modals";
import { CreateProjectModal } from "@/features/projects/CreateProjectModal";

export default function DashboardPage() {
  const createProjectModal = useModal(CreateProjectModal);

  return (
    <div className="p-8">
      <h1>Welcome to your dashboard</h1>

      <div className="p-4 border rounded-box flex flex-row justify-end">
        <button
          type="button"
          className="btn btn-sm btn-primary"
          onClick={() => {
            createProjectModal.show({});
          }}
        >
          New project
        </button>
      </div>

      <div>
        <ul>
          <li>
            <Link href="/">Personel</Link>
          </li>
        </ul>
      </div>

      <div className="p-4 border rounded-box">
        <p className="font-bold">Casting pool</p>

        <ul>
          <li>18th March</li>
          <li>19th March</li>
          <li>20th March</li>
        </ul>
      </div>

      <div>
        <button type="button" className="btn btn-sm btn-primary">
          Plan event
        </button>
      </div>
    </div>
  );
}
