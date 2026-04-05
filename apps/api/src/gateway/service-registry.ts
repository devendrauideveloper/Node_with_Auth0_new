import { env } from "../config/env.js";

export const gatewayServices = {
  authz: env.authzServiceUrl,
  profile: env.profileServiceUrl,
} as const;

export type GatewayServiceName = keyof typeof gatewayServices;

export function getGatewayServiceUrl(serviceName: string) {
  return gatewayServices[serviceName as GatewayServiceName] ?? null;
}
