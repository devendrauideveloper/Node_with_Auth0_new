import { getMongoConnection } from "./mongo.js";
import { env } from "../config/env.js";

type UserGroupsRecord = {
  roles?: unknown;
  groups?: unknown;
};

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is string => typeof item === "string");
}

export async function getUserRolesAndGroups(sub?: string, email?: string) {
  if (!sub && !email) {
    return { roles: [], groups: [] };
  }

  const orConditions = [
    sub ? [{ sub }, { userSub: sub }] : [],
    email ? [{ email }, { userEmail: email }] : [],
  ].flat();

  if (orConditions.length === 0) {
    return { roles: [], groups: [] };
  }

  const connection = await getMongoConnection();
  const record = await connection.connection
    .collection<UserGroupsRecord>(env.userGroupsCollection)
    .findOne(
      { $or: orConditions },
      { projection: { _id: 0, roles: 1, groups: 1 } },
    );

  return {
    roles: toStringArray(record?.roles),
    groups: toStringArray(record?.groups),
  };
}
