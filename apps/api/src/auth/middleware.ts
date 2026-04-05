import { auth } from "express-openid-connect";

import { env } from "../config/env.js";
import { createSessionStore } from "../services/session-store.js";

export async function createAuthMiddleware() {
  const sessionStore = await createSessionStore();

  const authConfig = {
    authRequired: false,
    auth0Logout: true,
    secret: env.sessionSecret,
    baseURL: env.appOrigin,
    clientID: env.clientID,
    clientSecret: env.clientSecret,
    issuerBaseURL: env.issuerBaseURL,
    routes: {
      login: false,
      logout: false,
      callback: env.callbackPath,
    },
    session: {
      name: "bffSession",
      store: sessionStore,
      rolling: true,
      rollingDuration: 60 * 60 * 8,
      absoluteDuration: 60 * 60 * 24,
      cookie: {
        httpOnly: true,
        sameSite: "lax",
        secure: env.nodeEnv === "production",
      },
    },
  };

  return auth(authConfig as never);
}
