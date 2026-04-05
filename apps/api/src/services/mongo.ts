import mongoose from "mongoose";

import { env } from "../config/env.js";

let mongoConnectionPromise: Promise<typeof mongoose> | null = null;

export function getMongoConnection(): Promise<typeof mongoose> {
  if (!mongoConnectionPromise) {
    mongoConnectionPromise = mongoose.connect(env.mongoUri, {
      dbName: env.mongoDbName,
    });
  }

  return mongoConnectionPromise;
}
