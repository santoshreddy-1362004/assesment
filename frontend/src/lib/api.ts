import type { AssignmentRecord, AssignmentResponse } from "./types";

const normalizeBaseUrl = (value: string) => value.replace(/\/$/, "");

const resolveHostBasedUrl = (port: number) => {
  if (typeof window === "undefined") {
    return `http://localhost:${port}`;
  }

  const { protocol, hostname, port: currentPort } = window.location;

  if (hostname.includes("-3000.")) {
    return `${protocol}//${hostname.replace("-3000.", `-${port}.`)}`;
  }

  if (currentPort) {
    const nextPort = currentPort === "3000" ? String(port) : currentPort;
    return `${protocol}//${hostname}:${nextPort}`;
  }

  if (hostname === "localhost" || hostname === "127.0.0.1") {
    return `${protocol}//${hostname}:${port}`;
  }

  return `${protocol}//${hostname}`;
};

export const getApiBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_API_URL) {
    return normalizeBaseUrl(process.env.NEXT_PUBLIC_API_URL);
  }
  return resolveHostBasedUrl(4000);
};

export const getWsBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_WS_URL) {
    return normalizeBaseUrl(process.env.NEXT_PUBLIC_WS_URL);
  }

  if (typeof window === "undefined") {
    return "ws://localhost:4000/ws";
  }

  const apiBase = resolveHostBasedUrl(4000);
  const wsProtocol = apiBase.startsWith("https") ? "wss" : "ws";
  return `${apiBase.replace(/^https?/, wsProtocol)}/ws`;
};

const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Request failed with status ${response.status}`);
  }
  return (await response.json()) as T;
};

export const createAssignment = async (payload: {
  title: string;
  subject: string;
  dueDate: string;
  instructions: string;
  questionTypes: Array<{ type: string; count: number; marks: number }>;
  inputText?: string;
  file?: File | null;
}): Promise<AssignmentRecord> => {
  const formData = new FormData();
  formData.append("title", payload.title);
  formData.append("subject", payload.subject);
  formData.append("dueDate", payload.dueDate);
  if (payload.instructions) formData.append("instructions", payload.instructions);
  if (payload.inputText) formData.append("inputText", payload.inputText);
  formData.append("questionTypes", JSON.stringify(payload.questionTypes));
  if (payload.file) {
    formData.append("file", payload.file);
  }

  const response = await fetch(`${getApiBaseUrl()}/api/assignments`, {
    method: "POST",
    body: formData
  });

  return handleResponse<AssignmentRecord>(response);
};

export const listAssignments = async (): Promise<AssignmentRecord[]> => {
  const response = await fetch(`${getApiBaseUrl()}/api/assignments`);
  return handleResponse<AssignmentRecord[]>(response);
};

export const getAssignment = async (id: string): Promise<AssignmentResponse> => {
  const response = await fetch(`${getApiBaseUrl()}/api/assignments/${id}`);
  return handleResponse<AssignmentResponse>(response);
};

export const regenerateAssignment = async (id: string): Promise<AssignmentRecord> => {
  const response = await fetch(`${getApiBaseUrl()}/api/assignments/${id}/regenerate`, {
    method: "POST"
  });
  return handleResponse<AssignmentRecord>(response);
};

export const deleteAssignment = async (id: string): Promise<void> => {
  const response = await fetch(`${getApiBaseUrl()}/api/assignments/${id}`, {
    method: "DELETE"
  });
  await handleResponse<{ ok: true }>(response);
};

