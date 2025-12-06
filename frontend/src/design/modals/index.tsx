"use client";

import {
  createContext,
  type Dispatch,
  type ReactNode,
  type RefObject,
  type SetStateAction,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";

export interface ModalLikeProps {
  close: () => void;
  className?: string;
}

type ModalTuple = [RefObject<HTMLDialogElement | null>, string, ReactNode];

interface ModalContextValue {
  setDialogRefs: Dispatch<SetStateAction<ModalTuple[]>>;
  updateDialog: (tuple: ModalTuple) => void;
}

const ModalContext = createContext<ModalContextValue>(0 as never);

export const ModalProvider = ({ children }: { children: ReactNode }) => {
  const [dialogRefs, setDialogRefs] = useState<ModalTuple[]>([]);

  const value = useMemo<ModalContextValue>(() => {
    return {
      setDialogRefs,
      updateDialog: ([dialogRef, id, child]) => {
        setDialogRefs((refs) => {
          const index = refs.findIndex(([, iid]) => iid === id);

          const clone = [...refs];

          if (index >= 0) {
            clone[index] = [dialogRef, id, child];
            if (!refs[index][2] && child) {
              dialogRef.current?.showModal();
            } else if (!child) {
              dialogRef.current?.close();
            }
          }

          return clone;
        });
      },
    };
  }, []);

  return (
    <ModalContext value={value}>
      {children}

      {dialogRefs.map(([dialogRef, id, dialogChild]) => (
        <dialog id={id} key={id} ref={dialogRef} className="modal">
          {dialogChild}

          <form method="dialog" className="modal-backdrop">
            <button type="submit">close</button>
          </form>
        </dialog>
      ))}
    </ModalContext>
  );
};

function useDialogSlot() {
  const { setDialogRefs, updateDialog } = useContext(ModalContext);

  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    setDialogRefs((refs) =>
      refs.some(([, i]) => i === id) ? refs : [...refs, [dialogRef, id, null]],
    );

    return () => {
      setDialogRefs((refs) => refs.filter(([, iid]) => iid !== id));
    };
  }, [setDialogRefs, id]);

  useEffect(() => {
    const intr = setInterval(() => {
      if (dialogRef.current) {
        clearInterval(intr);

        dialogRef.current.addEventListener("close", () => {
          console.log("DIALOG CLOSED", id);
          updateDialog([dialogRef, id, null]);
        });
      }
    }, 100);

    return () => clearInterval(intr);
  }, [id, updateDialog]);

  return useMemo(
    () =>
      [
        dialogRef,
        (children: ReactNode) => {
          updateDialog([dialogRef, id, children]);
        },
      ] as const,
    [id, updateDialog],
  );
}

interface ModalController<P extends ModalLikeProps> {
  show: (opts: Omit<P, keyof ModalLikeProps>) => void;
}

export function useModal<P extends ModalLikeProps>(Modal: React.FC<P>) {
  const [dialogRef, renderDialog] = useDialogSlot();

  return useMemo<ModalController<P>>(
    () => ({
      show: (opts: Omit<P, keyof ModalLikeProps>) => {
        const modalProps: ModalLikeProps = {
          close: () => {
            dialogRef.current?.close();
          },
          className: "modal-box",
        };

        renderDialog(<Modal {...({ ...opts, ...modalProps } as any)} />);
      },
    }),
    [Modal, renderDialog, dialogRef],
  );
}
