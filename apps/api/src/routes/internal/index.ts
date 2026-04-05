import { Router } from "express";

import { createInternalAuthzRouter } from "./authz.js";
import { createInternalProfileRouter } from "./profile.js";

export function createInternalServicesRouter() {
  const router = Router();

  router.use("/profile", createInternalProfileRouter());
  router.use("/authz", createInternalAuthzRouter());

  return router;
}
