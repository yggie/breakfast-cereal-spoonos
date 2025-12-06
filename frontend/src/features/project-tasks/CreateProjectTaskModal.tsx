import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import type { CreateProjectTaskRequest } from "@/app/api/project-tasks/route";
import type { ModalLikeProps } from "@/design/modals";

interface CreateProjectTaskModalProps extends ModalLikeProps {
  projectId: string;
}

export const CreateProjectTaskModal = ({
  close,
  className,
  projectId,
}: CreateProjectTaskModalProps) => {
  const router = useRouter();

  const createProjectMutation = useMutation({
    mutationKey: ["create-project-task"],
    mutationFn: ({
      name,
      description,
    }: {
      name: string;
      description?: string;
    }) => {
      return fetch("/api/project-tasks", {
        method: "POST",
        body: JSON.stringify({ name, projectId, description }),
      });
    },
  });

  const { register, handleSubmit } = useForm<CreateProjectTaskRequest>();

  return (
    <form
      className={className}
      onSubmit={(e) => {
        handleSubmit(async (data) => {
          const resp = await createProjectMutation.mutateAsync({
            name: data.name,
            description: data.description,
          });
          const { taskId } = await resp.json();

          router.push(`/project/${projectId}/task/${taskId}`);
          close();
        })(e).catch((err) => console.error(err));
      }}
    >
      <fieldset className="fieldset">
        <legend className="fieldset-label">Task name</legend>

        <input type="text" className="input" {...register("name")} />
      </fieldset>

      <fieldset className="fieldset">
        <legend className="fieldset-label">Description</legend>

        <textarea className="textarea" {...register("description")} />
        <p className="label">Optional</p>
      </fieldset>

      <div className="modal-action">
        <button type="button" className="btn btn-ghost" onClick={close}>
          Close
        </button>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={createProjectMutation.isPending}
        >
          {createProjectMutation.isPending ? (
            <span className="loading loading-spinner"></span>
          ) : null}
          Create
        </button>
      </div>
    </form>
  );
};
