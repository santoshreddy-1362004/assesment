import { Queue } from "bullmq";
import { getBullConnectionOptions } from "./bullmq-connection.js";

const connection = getBullConnectionOptions();

export const assignmentQueue = new Queue("assignment_generation", { connection });
