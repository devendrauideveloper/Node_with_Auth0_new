import type { Request, Response } from "express";

// In TypeScript, `&` combines types here; it is not a bitwise operator.
export type OidcRequest = Request & {
  oidc: {
    isAuthenticated: () => boolean;
    user?: {
      sub?: string;
      email?: string;
      name?: string;
      nickname?: string;
      picture?: string;
    };
  };
};

export type OidcResponse = Response & {
  oidc: {
    login: (options?: {
      returnTo?: string;
      authorizationParams?: Record<string, string>;
    }) => Promise<void>;
    logout: (options?: { returnTo?: string }) => Promise<void>;
  };
};
