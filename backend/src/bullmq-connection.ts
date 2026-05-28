import type { ConnectionOptions } from "bullmq";
import { config } from "./config.js";

export function getBullConnectionOptions(): ConnectionOptions {
  const url = new URL(config.redisUrl);
  const port = url.port ? Number.parseInt(url.port, 10) : 6379;
  const db = url.pathname ? Number.parseInt(url.pathname.slice(1), 10) || 0 : 0;
  const connection: ConnectionOptions = {
    host: url.hostname || "localhost",
    port,
    db
  };

  if (url.username) {
    connection.username = url.username;
  }

  if (url.password) {
    connection.password = url.password;
  }

  if (url.protocol === "rediss:") {
    connection.tls = {};
  }

  return connection;
}
