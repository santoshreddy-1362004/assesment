import { createRedis } from "../redis.js";
import type { AssignmentStatus } from "../models/Assignment.js";

export type AssignmentEventType =
  | "assignment.queued"
  | "assignment.processing"
  | "assignment.completed"
  | "assignment.failed";

export interface AssignmentEvent {
  type: AssignmentEventType;
  assignmentId: string;
  status: AssignmentStatus;
  progress?: number;
  error?: string;
}

const publisher = createRedis();

export async function publishAssignmentEvent(event: AssignmentEvent) {
  await publisher.publish("assignment_events", JSON.stringify(event));
}
