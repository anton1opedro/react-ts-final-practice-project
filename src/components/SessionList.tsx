import { SessionItem } from "./SessionItem.tsx";
import { Session } from "../sessions/types.ts";

type SessionListProps = {
  sessions: Session[];
};
function SessionList(props: SessionListProps) {
  const sessions = props.sessions;
  if (sessions.length === 0) {
    return <p className="muted">No sessions yet. Add one on the left.</p>;
  }

  return (
    <ul id="sessions-list">
      {sessions.map((s) => (
        <li key={s.id}>
          <SessionItem key={s.id} session={s} />
        </li>
      ))}
    </ul>
  );
}

export { SessionList };
