import { Session } from "../sessions/types";
import { Button } from "./Button.tsx";

type SessionItemProps = {
  session: Session;
};

function SessionItem(props: SessionItemProps) {
  return (
    <article className="session-item">
      <img src={props.session.image} alt={props.session.title} />
      <div className="session-data">
        <div>
          <h3>{props.session.title}</h3>
          <p>{props.session.summary}</p>
        </div>
        <p className="actions">
          <Button to={props.session.id}>Learn More</Button>
        </p>
      </div>
    </article>
  );
}

export { SessionItem };
