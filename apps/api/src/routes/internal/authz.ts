import { Router, type Request, type Response } from "express";

import { requireAuthenticatedUser } from "../../auth/require-authenticated-user.js";
import { getUserRolesAndGroups } from "../../services/user-groups.js";
import type { OidcRequest } from "../../types/oidc.js";

export function createInternalAuthzRouter() {
  const router = Router();

  router.get("/", async (req: Request, res: Response) => {
    const oidcReq = req as OidcRequest;

    if (!requireAuthenticatedUser(oidcReq, res)) {
      return;
    }

    const authz = await getUserRolesAndGroups(
      oidcReq.oidc.user?.sub,
      oidcReq.oidc.user?.email,
    );

    res.status(200).json(authz);
  });

  return router;
}
