import type { SessionUser } from "@repo/shared";

import type { OidcRequest } from "../types/oidc.js";
import { getUserRolesAndGroups } from "../services/user-groups.js";

export async function toSessionUser(req: OidcRequest): Promise<SessionUser> {
  const rolesAndGroups = await getUserRolesAndGroups(
    req.oidc.user?.sub,
    req.oidc.user?.email,
  );

  return {
    sub: req.oidc.user?.sub ?? "",
    email: req.oidc.user?.email,
    name: req.oidc.user?.name,
    nickname: req.oidc.user?.nickname,
    picture: req.oidc.user?.picture,
    roles: rolesAndGroups.roles,
    groups: rolesAndGroups.groups,
  };
}
