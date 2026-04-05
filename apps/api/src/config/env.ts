import path from "node:path";

import dotenv from "dotenv";

dotenv.config({ path: path.resolve(process.cwd(), "../../.env") });

export const env = {
  port: Number(process.env.PORT ?? 4000),
  appOrigin: process.env.APP_ORIGIN ?? "http://localhost:3001",
  apiOrigin: process.env.API_ORIGIN ?? "http://localhost:4000",
  issuerBaseURL:
    process.env.AUTH0_ISSUER_BASE_URL ?? "https://example.us.auth0.com",
  sessionSecret:
    process.env.AUTH0_SESSION_SECRET ?? "replace-this-with-a-random-secret",
  clientID: process.env.AUTH0_CLIENT_ID,
  clientSecret: process.env.AUTH0_CLIENT_SECRET,
  loginPath: process.env.AUTH0_LOGIN_PATH ?? "/v1/auth/login",
  logoutPath: process.env.AUTH0_LOGOUT_PATH ?? "/v1/auth/logout",
  callbackPath: process.env.AUTH0_CALLBACK_PATH ?? "/v1/auth/callback",
  defaultReturnTo:
    process.env.AUTH0_DEFAULT_RETURN_TO ?? process.env.APP_ORIGIN ?? "http://localhost:3001",
  allowedReturnToOrigins: new Set(
    (process.env.AUTH0_ALLOWED_RETURN_TO_URLS ??
      process.env.APP_ORIGIN ??
      "http://localhost:3001")
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean),
  ),
  mongoUri: process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/auth-groups",
  mongoDbName: process.env.MONGODB_DB_NAME ?? "auth-groups",
  userGroupsCollection: process.env.USER_GROUPS_COLLECTION ?? "user_groups",
  redisUrl: process.env.REDIS_URL ?? "redis://127.0.0.1:6379",
  profileServiceUrl:
    process.env.PROFILE_SERVICE_URL ?? "http://localhost:4000/internal/services/profile",
  authzServiceUrl:
    process.env.AUTHZ_SERVICE_URL ?? "http://localhost:4000/internal/services/authz",
  nodeEnv: process.env.NODE_ENV ?? "development",
};
