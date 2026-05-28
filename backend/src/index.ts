import http from "http";
import path from "path";
import fs from "fs";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { config } from "./config.js";
import { connectMongo } from "./db.js";
import assignmentsRouter from "./routes/assignments.js";
import { setupWebSocket } from "./socket.js";

const app = express();

app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(morgan("dev"));
app.use(express.json({ limit: "1mb" }));

const uploadsPath = path.resolve(process.cwd(), config.uploadsDir);
fs.mkdirSync(uploadsPath, { recursive: true });
app.use("/uploads", express.static(uploadsPath));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/api/assignments", assignmentsRouter);

const server = http.createServer(app);
setupWebSocket(server);

const start = async () => {
  await connectMongo();
  server.listen(config.port, () => {
    console.log(`Backend listening on port ${config.port}`);
  });
};

start().catch((error) => {
  console.error("Failed to start backend", error);
  process.exit(1);
});
