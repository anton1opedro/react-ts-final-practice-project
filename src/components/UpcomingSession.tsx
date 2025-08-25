import { Session } from "../sessions/types.ts";
import { Button } from "./Button.tsx";

type UpcomingSessionProps = {
  session: Session;
  onCancel: () => void;
};

function UpcomingSession(props: UpcomingSessionProps) {
  return (
    <article className="upcoming-session">
      <div>
        <h3>{props.session.title}</h3>
        <p>{props.session.summary}</p>
        <time dateTime={new Date(props.session.date).toISOString()}>
          {new Date(props.session.date).toLocaleDateString("en-US", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </time>
      </div>
      <p className="actions">
        <Button textOnly onClick={props.onCancel}>
          Cancel
        </Button>
      </p>
    </article>
  );
}

export { UpcomingSession };
