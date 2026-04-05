import { Router, type Request, type Response } from "express";
import type { BffBootstrapResponse } from "@repo/shared";

import { env } from "../config/env.js";
import { sanitizeReturnTo } from "../auth/return-to.js";
import { toSessionUser } from "../auth/session-user.js";
import type { OidcRequest } from "../types/oidc.js";

export function createBffRouter() {
  const router = Router();

  router.get("/bootstrap", async (req: Request, res: Response<BffBootstrapResponse>) => {
    const oidcReq = req as OidcRequest;
    const returnTo = sanitizeReturnTo(req.query.returnTo);

    if (!oidcReq.oidc.isAuthenticated()) {
      res.status(401).json({
        authenticated: false,
        user: null,
        loginUrl: `${env.appOrigin}${env.loginPath}?returnTo=${encodeURIComponent(returnTo)}`,
        logoutUrl: `${env.appOrigin}${env.logoutPath}`,
        gateway: {
          profile: `${env.appOrigin}/v1/gateway/profile/`,
          authz: `${env.appOrigin}/v1/gateway/authz/`,
        },
      });
      return;
    }

    res.status(200).json({
      authenticated: true,
      user: await toSessionUser(oidcReq),
      loginUrl: `${env.appOrigin}${env.loginPath}?returnTo=${encodeURIComponent(returnTo)}`,
      logoutUrl: `${env.appOrigin}${env.logoutPath}?returnTo=${encodeURIComponent(env.defaultReturnTo)}`,
      gateway: {
        profile: `${env.appOrigin}/v1/gateway/profile/`,
        authz: `${env.appOrigin}/v1/gateway/authz/`,
      },
    });
  });

  return router;
}
