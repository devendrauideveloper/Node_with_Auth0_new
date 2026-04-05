import type { Response } from "express";

import type { OidcRequest } from "../types/oidc.js";

export function requireAuthenticatedUser(req: OidcRequest, res: Response) {
  if (req.oidc.isAuthenticated()) {
    return true;
  }

  res.status(401).json({
    message: "Authentication required.",
  });

  return false;
}
