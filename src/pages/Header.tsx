import { NavLink, Outlet } from "react-router-dom";
import { useState } from "react";
import UpcomingSessions from "../components/UpcomingSessions.tsx";
import { Button } from "../components/Button.tsx";
import SessionsContextProvider from "../store/sessions-context.tsx";

function HeaderComponent() {
  const [upcomingSessionsVisible, setUpcomingSessionsVisible] = useState(false);

  function showUpcomingSessions() {
    setUpcomingSessionsVisible(true);
  }

  function hideUpcomingSessions() {
    setUpcomingSessionsVisible(false);
  }

  return (
    <>
      <SessionsContextProvider>
        {upcomingSessionsVisible && (
          <UpcomingSessions onClose={hideUpcomingSessions} />
        )}
        <header id="main-header">
          <nav>
            <ul>
              <li>
                <NavLink to="/" end>
                  Our Mission
                </NavLink>
              </li>
              <li>
                <NavLink to="/sessions">Browse Sessions</NavLink>
              </li>
              <li>
                <Button onClick={showUpcomingSessions}>
                  Upcoming Sessions
                </Button>
              </li>
            </ul>
          </nav>
        </header>

        <main>
          <Outlet />
        </main>
      </SessionsContextProvider>
    </>
  );
}

export { HeaderComponent };
