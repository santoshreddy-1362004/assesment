"use client";

import { useEffect, useRef } from "react";
import { getAssignment, getWsBaseUrl } from "./api";
import { toQuestionPaper } from "./adapters";
import { useAssignmentStore } from "./assignment-store";

export const useAssignmentSocket = () => {
  const assignmentId = useAssignmentStore((state) => state.assignmentId);
  const setStatus = useAssignmentStore((state) => state.setStatus);
  const setSocketStatus = useAssignmentStore((state) => state.setSocketStatus);
  const setProgress = useAssignmentStore((state) => state.setProgress);
  const setOutput = useAssignmentStore((state) => state.setOutput);
  const setLastError = useAssignmentStore((state) => state.setLastError);

  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (!assignmentId) return;

    const socket = new WebSocket(`${getWsBaseUrl()}?assignmentId=${assignmentId}`);
    socketRef.current = socket;

    setSocketStatus("connecting");

    socket.onopen = () => {
      setSocketStatus("connected");
    };

    socket.onmessage = async (event) => {
      try {
        const message = JSON.parse(event.data) as {
          type?: string;
          status?: string;
          assignmentId?: string;
          progress?: number;
          error?: string;
        };

        if (message.assignmentId && message.assignmentId !== assignmentId) {
          return;
        }

        if (message.type === "assignment.queued") {
          setStatus("queued");
          setProgress(message.progress ?? 0);
          return;
        }

        if (message.type === "assignment.processing") {
          setStatus("generating");
          setProgress(message.progress ?? 15);
          return;
        }

        if (message.type === "assignment.completed") {
          setStatus("done");
          setProgress(100);
          setLastError(null);
          const response = await getAssignment(assignmentId);
          if (response.result) {
            setOutput(toQuestionPaper(response.assignment, response.result));
          }
          return;
        }

        if (message.type === "assignment.failed") {
          setStatus("failed");
          setLastError(message.error ?? "Generation failed");
          return;
        }
      } catch {
        return;
      }
    };

    socket.onerror = () => {
      setSocketStatus("disconnected");
    };

    socket.onclose = () => {
      setSocketStatus("disconnected");
    };

    return () => {
      socket.close();
    };
  }, [assignmentId, setLastError, setOutput, setProgress, setSocketStatus, setStatus]);
};
