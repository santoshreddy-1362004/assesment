import { config } from "../config.js";
import { assessmentSchema, type AssessmentPayload } from "./schema.js";

type FallbackFn = () => AssessmentPayload;

const extractJson = (content: string) => {
  const firstBrace = content.indexOf("{");
  const lastBrace = content.lastIndexOf("}");
  if (firstBrace < 0 || lastBrace < 0 || lastBrace <= firstBrace) {
    throw new Error("LLM response did not contain JSON");
  }
  return content.slice(firstBrace, lastBrace + 1);
};

const callOpenAI = async (prompt: string) => {
  const response = await fetch(config.llm.endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.llm.apiKey}`
    },
    body: JSON.stringify({
      model: config.llm.model,
      messages: [
        {
          role: "system",
          content: "You output JSON only. No markdown."
        },
        { role: "user", content: prompt }
      ],
      temperature: 0.2
    }),
    signal: AbortSignal.timeout(config.llm.timeoutMs)
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`LLM request failed (${response.status}): ${errorText}`);
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };

  const content = data.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error("LLM response missing content");
  }

  return content;
};

const callOllama = async (prompt: string) => {
  const response = await fetch(config.llm.endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: config.llm.model,
      messages: [
        {
          role: "system",
          content: "You output JSON only. No markdown."
        },
        { role: "user", content: prompt }
      ],
      stream: false,
      format: "json"
    }),
    signal: AbortSignal.timeout(config.llm.timeoutMs)
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`LLM request failed (${response.status}): ${errorText}`);
  }

  const data = (await response.json()) as {
    message?: { content?: string };
    response?: string;
  };

  const content = data.message?.content ?? data.response;
  if (!content) {
    throw new Error("LLM response missing content");
  }

  return content;
};

export async function generateAssessment(
  prompt: string,
  fallback: FallbackFn
): Promise<AssessmentPayload> {
  if (config.llm.provider === "mock") {
    return fallback();
  }

  if ((config.llm.provider === "openai" || config.llm.provider === "groq") && !config.llm.apiKey) {
    return fallback();
  }

  try {
    let content = "";
    if (config.llm.provider === "ollama") {
      content = await callOllama(prompt);
    } else if (config.llm.provider === "openai" || config.llm.provider === "groq") {
      content = await callOpenAI(prompt);
    } else {
      throw new Error(`Unsupported LLM provider: ${config.llm.provider}`);
    }
    const jsonText = extractJson(content);
    const parsed = JSON.parse(jsonText) as unknown;
    return assessmentSchema.parse(parsed);
  } catch (error) {
    if (config.llm.strict) {
      throw error;
    }
    const message = error instanceof Error ? error.message : String(error);
    console.error("LLM request failed, using fallback:", message);
    return fallback();
  }
}
