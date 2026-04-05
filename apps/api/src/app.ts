import cors from "cors";
import express from "express";

import { env } from "./config/env.js";
import { createAuthMiddleware } from "./auth/middleware.js";
import { createAuthRouter } from "./routes/auth.js";
import { createBffRouter } from "./routes/bff.js";
import { createGatewayRouter } from "./routes/gateway.js";
import { createInternalServicesRouter } from "./routes/internal/index.js";

export async function createApp() {
  const app = express();

  app.use(
    cors({
      origin: env.appOrigin,
      credentials: true,
    }),
  );
  app.use(express.json());
  app.use(await createAuthMiddleware());

  app.get("/", (_req, res) => {
    res.status(200).json({ message: "API is running" });
  });

  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
  });

  app.use("/v1/auth", createAuthRouter());
  app.use("/v1/bff", createBffRouter());
  app.use("/v1/gateway", createGatewayRouter());
  app.use("/internal/services", createInternalServicesRouter());

  return app;
}
