import { Router, type Request, type Response } from "express";

import { requireAuthenticatedUser } from "../../auth/require-authenticated-user.js";
import type { OidcRequest } from "../../types/oidc.js";

export function createInternalProfileRouter() {
  const router = Router();

  router.get("/", (req: Request, res: Response) => {
    const oidcReq = req as OidcRequest;

    if (!requireAuthenticatedUser(oidcReq, res)) {
      return;
    }

    res.status(200).json({
      sub: oidcReq.oidc.user?.sub ?? "",
      email: oidcReq.oidc.user?.email ?? null,
      name: oidcReq.oidc.user?.name ?? null,
      nickname: oidcReq.oidc.user?.nickname ?? null,
      picture: oidcReq.oidc.user?.picture ?? null,
    });
  });

  return router;
}
