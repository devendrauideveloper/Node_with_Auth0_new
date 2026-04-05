import { Router, type Request, type Response } from "express";
import type { AuthSessionResponse } from "@repo/shared";

import { env } from "../config/env.js";
import { sanitizeReturnTo } from "../auth/return-to.js";
import { toSessionUser } from "../auth/session-user.js";
import type { OidcRequest, OidcResponse } from "../types/oidc.js";

export function createAuthRouter() {
  const router = Router();

  router.get("/login", async (req: Request, res: Response) => {
    const oidcRes = res as OidcResponse;
    const returnTo = sanitizeReturnTo(req.query.returnTo);

    await oidcRes.oidc.login({
      returnTo,
      authorizationParams: {
        scope: "openid profile email",
      },
    });
  });

  router.get("/logout", async (req: Request, res: Response) => {
    const oidcRes = res as OidcResponse;
    const returnTo = sanitizeReturnTo(req.query.returnTo);

    await oidcRes.oidc.logout({ returnTo });
  });

  router.get("/session", async (req: Request, res: Response<AuthSessionResponse>) => {
    const oidcReq = req as OidcRequest;
    const returnTo = sanitizeReturnTo(req.query.returnTo);

    if (!oidcReq.oidc.isAuthenticated()) {
      res.status(401).json({
        authenticated: false,
        user: null,
        loginUrl: `${env.appOrigin}${env.loginPath}?returnTo=${encodeURIComponent(returnTo)}`,
        logoutUrl: `${env.appOrigin}${env.logoutPath}`,
      });
      return;
    }

    res.status(200).json({
      authenticated: true,
      user: await toSessionUser(oidcReq),
      loginUrl: `${env.appOrigin}${env.loginPath}?returnTo=${encodeURIComponent(returnTo)}`,
      logoutUrl: `${env.appOrigin}${env.logoutPath}?returnTo=${encodeURIComponent(env.defaultReturnTo)}`,
    });
  });

  return router;
}
