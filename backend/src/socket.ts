import { WebSocketServer, WebSocket } from "ws";
import type { Server } from "http";
import { createRedis } from "./redis.js";
import type { AssignmentEvent } from "./services/events.js";

type ClientInfo = {
  socket: WebSocket;
  assignmentId?: string;
};

const clients = new Set<ClientInfo>();

const parseAssignmentId = (urlValue?: string | null) => {
  if (!urlValue) {
    return undefined;
  }
  try {
    const url = new URL(urlValue, "http://localhost");
    const assignmentId = url.searchParams.get("assignmentId");
    return assignmentId || undefined;
  } catch {
    return undefined;
  }
};

const broadcastEvent = (event: AssignmentEvent) => {
  const payload = JSON.stringify(event);
  for (const client of clients) {
    if (!client.assignmentId || client.assignmentId === event.assignmentId) {
      if (client.socket.readyState === WebSocket.OPEN) {
        client.socket.send(payload);
      }
    }
  }
};

export function setupWebSocket(server: Server) {
  const wss = new WebSocketServer({ server, path: "/ws" });

  wss.on("connection", (socket, request) => {
    const assignmentId = parseAssignmentId(request.url);
    const client: ClientInfo = { socket, assignmentId };
    clients.add(client);

    socket.on("message", (data) => {
      try {
        const raw = typeof data === "string" ? data : data.toString();
        const message = JSON.parse(raw) as { type?: string; assignmentId?: string };
        if (message.type === "subscribe" && message.assignmentId) {
          client.assignmentId = message.assignmentId;
        }
      } catch {
        return;
      }
    });

    socket.on("close", () => {
      clients.delete(client);
    });
  });

  const subscriber = createRedis();
  subscriber.subscribe("assignment_events");
  subscriber.on("message", (_channel: string, message: string) => {
    try {
      const event = JSON.parse(message) as AssignmentEvent;
      broadcastEvent(event);
    } catch {
      return;
    }
  });
}
