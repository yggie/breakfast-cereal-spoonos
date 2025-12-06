import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import type { ModalLikeProps } from "@/design/modals";

export const CreateProjectModal = ({ close, className }: ModalLikeProps) => {
  const router = useRouter();

  const createProjectMutation = useMutation({
    mutationKey: ["create-project"],
    mutationFn: ({ name }: { name: string }) => {
      return fetch("/api/projects", {
        method: "POST",
        body: JSON.stringify({ name }),
      });
    },
  });

  const { register, handleSubmit } = useForm({
    defaultValues: {
      name: "",
    },
  });

  return (
    <form
      className={className}
      onSubmit={(e) => {
        handleSubmit(async (data) => {
          const resp = await createProjectMutation.mutateAsync({
            name: data.name,
          });
          const { projectId } = await resp.json();

          router.push(`/project/${projectId}`);
          close();
        })(e).catch((err) => console.error(err));
      }}
    >
      <fieldset className="fieldset">
        <legend className="fieldset-label">Project name</legend>

        <input type="text" className="input" {...register("name")} />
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
