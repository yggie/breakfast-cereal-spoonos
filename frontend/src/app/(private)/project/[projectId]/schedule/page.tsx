"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { ModalLikeProps, useModal } from "@/design/modals";

interface NewScheduleItemModalFormValues {
  endTime: string;
  startTime: string;
}

const NewScheduleItemModal = ({ close, className }: ModalLikeProps) => {
  const { register, handleSubmit } = useForm<NewScheduleItemModalFormValues>();

  return (
    <form
      className={className}
      onSubmit={(e) => {
        handleSubmit((data) => {
          console.log("submit", data);
          console.log(
            "parsed",
            new Date(data.startTime),
            new Date(data.endTime),
          );
        })(e).catch((e) => console.error(e));
      }}
    >
      <fieldset className="fieldset">
        <legend className="fieldset-legend">What needs to be done?</legend>
        <input type="text" className="input" placeholder="e.g. Modelling" />
      </fieldset>

      <fieldset className="fieldset">
        <legend className="fieldset-legend">Start time</legend>
        <input
          type="datetime-local"
          className="input"
          {...register("startTime")}
        />
      </fieldset>

      <fieldset className="fieldset">
        <legend className="fieldset-legend">End time</legend>
        <input
          type="datetime-local"
          className="input"
          {...register("endTime")}
        />
      </fieldset>

      <div className="modal-action">
        <button type="button" className="btn btn-ghost" onClick={close}>
          Close
        </button>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </div>
    </form>
  );
};

export default function ProjectSchedulePage() {
  const { projectId } = useParams<{ projectId: string }>();

  const newScheduleItemModal = useModal(NewScheduleItemModal);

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
          <li>Schedule</li>
        </ul>
      </div>

      <h1>Project Schedule for {projectId}</h1>

      <div className="p-4 border rounded-box flex flex-row justify-end">
        <button
          type="button"
          className="btn btn-sm btn-primary"
          onClick={() => {
            newScheduleItemModal.show({});
          }}
        >
          New schedule item
        </button>
      </div>
    </div>
  );
}
