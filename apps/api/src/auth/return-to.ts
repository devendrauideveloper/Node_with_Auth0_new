import { env } from "../config/env.js";

export function sanitizeReturnTo(input: unknown): string {
  if (typeof input !== "string" || input.trim().length === 0) {
    return env.defaultReturnTo;
  }

  if (input.startsWith("/")) {
    return `${env.appOrigin}${input}`;
  }

  try {
    const parsedUrl = new URL(input);

    if (env.allowedReturnToOrigins.has(parsedUrl.origin)) {
      return parsedUrl.toString();
    }
  } catch {
    return env.defaultReturnTo;
  }

  return env.defaultReturnTo;
}
