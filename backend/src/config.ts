import dotenv from "dotenv";

dotenv.config();

const toNumber = (value: string | undefined, fallback: number) => {
  const parsed = Number.parseInt(value ?? "", 10);
  return Number.isFinite(parsed) ? parsed : fallback;
};

export const config = {
  port: toNumber(process.env.PORT, 4000),
  mongoUri: process.env.MONGODB_URI || "mongodb://localhost:27017/vedaai",
  redisUrl: process.env.REDIS_URL || "redis://localhost:6379",
  uploadsDir: process.env.UPLOADS_DIR || "uploads",
  llm: {
    provider: process.env.LLM_PROVIDER || "mock",
    apiKey: process.env.LLM_API_KEY || "",
    model: process.env.LLM_MODEL || "gpt-4o-mini",
    endpoint: process.env.LLM_ENDPOINT || "https://api.openai.com/v1/chat/completions",
    timeoutMs: toNumber(process.env.LLM_TIMEOUT_MS, 30000),
    strict: (process.env.LLM_STRICT || "").toLowerCase() === "true"
  }
};
