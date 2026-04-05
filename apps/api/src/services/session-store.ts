import { RedisStore } from "connect-redis";
import { createClient } from "redis";

import { env } from "../config/env.js";

type RedisClient = ReturnType<typeof createClient>;

let redisClientPromise: Promise<RedisClient> | null = null;

async function getRedisClient(): Promise<RedisClient> {
  if (!redisClientPromise) {
    const client = createClient({
      url: env.redisUrl,
      socket: {
        reconnectStrategy: (retries) => Math.min(retries * 50, 1000),
      },
    });

    client.on("error", (error) => {
      console.error("Redis client error", error);
    });

    redisClientPromise = client.connect().then(() => client);
  }

  return redisClientPromise;
}

export async function createSessionStore() {
  const redisClient = await getRedisClient();

  return new RedisStore({
    client: redisClient,
    prefix: "bff:session:",
  });
}
