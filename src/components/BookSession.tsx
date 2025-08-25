import { FormEvent, useEffect, useRef } from "react";
import { useSessionsContext } from "../store/sessions-context.tsx";
import { Button } from "./Button.tsx";
import { Session } from "../sessions/types.ts";
import { Modal, ModalHandle } from "./Modal.tsx";

type BookSessionProps = {
  session: Session;
  onDone: () => void;
};

function BookSession({ session, onDone }: BookSessionProps) {
  const modal = useRef<ModalHandle>(null);
  const sessionsCtx = useSessionsContext();

  useEffect(() => {
    if (modal.current) {
      modal.current.open();
    }
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData);
    console.log(data);
    sessionsCtx.bookSession(session);
    onDone();
  }

  return (
    <Modal ref={modal} onClose={onDone}>
      <h2>Book Session</h2>
      <form onSubmit={handleSubmit}>
        <div className="control">
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" type="text" />

          <label htmlFor="email">Your email</label>
          <input id="email" name="email" type="email" />
        </div>
        <p className="actions">
          <Button type="button" textOnly onClick={onDone}>
            Cancel
          </Button>
          <Button>Book Session</Button>
        </p>
      </form>
    </Modal>
  );
}

export { BookSession };
