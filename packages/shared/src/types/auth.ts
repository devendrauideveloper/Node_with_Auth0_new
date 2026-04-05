export interface SessionUser {
  sub: string;
  email?: string;
  name?: string;
  nickname?: string;
  picture?: string;
  roles: string[];
  groups: string[];
}

export interface AuthSessionResponse {
  authenticated: boolean;
  user: SessionUser | null;
  loginUrl: string;
  logoutUrl: string;
}

export interface BffBootstrapResponse extends AuthSessionResponse {
  gateway: {
    profile: string;
    authz: string;
  };
}
