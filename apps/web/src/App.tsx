import { useEffect, useState } from "react";
import type { BffBootstrapResponse } from "@repo/shared";
import "./App.css";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000";

function App() {
  const [session, setSession] = useState<BffBootstrapResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const currentUrl = window.location.href;

    async function loadSession() {
      try {
        const response = await fetch(
          `${apiBaseUrl}/v1/bff/bootstrap?returnTo=${encodeURIComponent(currentUrl)}`,
          {
            credentials: "include",
          },
        );

        const payload = (await response.json()) as BffBootstrapResponse;
        setSession(payload);
      } catch {
        setErrorMessage("We couldn't reach the auth service. Check that the API is running.");
      } finally {
        setIsLoading(false);
      }
    }

    void loadSession();
  }, []);

  if (isLoading) {
    return (
      <main className="shell">
        <section className="panel panel--centered">
          <p className="eyebrow">Session check</p>
          <h1>Preparing your workspace</h1>
          <p className="muted">Looking for a valid server-side session.</p>
        </section>
      </main>
    );
  }

  if (errorMessage || !session) {
    return (
      <main className="shell">
        <section className="panel panel--centered">
          <p className="eyebrow">Connection issue</p>
          <h1>Authentication service unavailable</h1>
          <p className="muted">{errorMessage ?? "Unknown error"}</p>
        </section>
      </main>
    );
  }

  if (!session.authenticated) {
    return (
      <main className="shell">
        <section className="hero-card">
          <div className="hero-copy">
            <p className="eyebrow">Central access</p>
            <h1>One login experience for every connected frontend.</h1>
            <p className="lead">
              This app never receives an access token directly. Sign-in happens
              through the server, which keeps the session in an HTTP-only cookie
              and can later attach your DB-backed roles and groups.
            </p>
            <div className="action-row">
              <a className="primary-button" href={session.loginUrl}>
                Continue to sign in
              </a>
              <span className="helper-text">
                You will return here after authentication.
              </span>
            </div>
          </div>

          <aside className="info-card">
            <h2>What this page does</h2>
            <ul>
              <li>Checks whether the browser already has a valid server session.</li>
              <li>Redirects sign-in through your BFF instead of exposing tokens to the UI.</li>
              <li>Routes frontend-safe data access through a gateway layer you can keep stable later.</li>
            </ul>
          </aside>
        </section>
      </main>
    );
  }

  return (
    <main className="shell">
      <section className="hero-card hero-card--authenticated">
        <div className="hero-copy">
          <p className="eyebrow">Authenticated</p>
          <h1>Welcome back{session.user?.name ? `, ${session.user.name}` : ""}.</h1>
          <p className="lead">
            Your browser is using a server-managed session. The next step is to
            replace the placeholder role lookup with your MongoDB group model.
          </p>
        </div>

        <aside className="info-card">
          <h2>Session snapshot</h2>
          <dl className="details-list">
            <div>
              <dt>Subject</dt>
              <dd>{session.user?.sub ?? "Unknown"}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{session.user?.email ?? "Not provided"}</dd>
            </div>
            <div>
              <dt>Roles</dt>
              <dd>{session.user?.roles.length ? session.user.roles.join(", ") : "Not loaded yet"}</dd>
            </div>
            <div>
              <dt>Gateway</dt>
              <dd>{session.gateway.authz}</dd>
            </div>
          </dl>

          <a className="secondary-button" href={session.logoutUrl}>
            Sign out
          </a>
        </aside>
      </section>
    </main>
  );
}

export default App;
