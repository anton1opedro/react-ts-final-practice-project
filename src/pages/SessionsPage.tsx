import { SessionList } from "../components/SessionList.tsx";
import { SESSIONS } from "../dummy-sessions.ts";

function SessionsPage() {
  return (
    <main id="sessions-page">
      <header>
        <h1>Book a Session</h1>
        <p className="muted">Add, view, filter and manage your sessions.</p>
      </header>
      <SessionList sessions={SESSIONS} />
    </main>
  );
}

export { SessionsPage };
