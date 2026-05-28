import Redis, { type RedisOptions, type Redis as RedisClient } from "ioredis";
import { config } from "./config.js";

type RedisCtor = new (
  url: string,
  options?: RedisOptions
) => RedisClient;

export function createRedis() {
  const RedisClient = Redis as unknown as RedisCtor;
  return new RedisClient(config.redisUrl, { maxRetriesPerRequest: null });
}
