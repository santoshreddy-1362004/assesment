import { Worker } from "bullmq";
import { connectMongo } from "./db.js";
import { getBullConnectionOptions } from "./bullmq-connection.js";
import { Assignment } from "./models/Assignment.js";
import { Result } from "./models/Result.js";
import { buildPrompt } from "./services/prompt.js";
import { generateAssessment } from "./services/llm.js";
import { mockAssessmentFromAssignment } from "./services/mock-generator.js";
import { publishAssignmentEvent } from "./services/events.js";
import { config } from "./config.js";

const connection = getBullConnectionOptions();

const start = async () => {
  await connectMongo();

  console.log(
    `LLM provider: ${config.llm.provider}, model: ${config.llm.model}, apiKey: ${
      config.llm.apiKey ? "set" : "missing"
    }`
  );

  const worker = new Worker(
    "assignment_generation",
    async (job) => {
      const assignmentId = job.data.assignmentId as string;
      if (!assignmentId) {
        throw new Error("Missing assignmentId in job payload");
      }

      const assignment = await Assignment.findById(assignmentId).lean();
      if (!assignment) {
        throw new Error("Assignment not found");
      }

      await Assignment.findByIdAndUpdate(assignmentId, {
        status: "processing",
        lastError: undefined
      });

      await publishAssignmentEvent({
        type: "assignment.processing",
        assignmentId,
        status: "processing",
        progress: 10
      });

      await job.updateProgress(10);

      try {
        const prompt = buildPrompt({
          title: assignment.title,
          subject: assignment.subject,
          dueDate: assignment.dueDate,
          instructions: assignment.instructions ?? undefined,
          inputText: assignment.inputText ?? undefined,
          questionTypes: assignment.questionTypes
        });

        const assessment = await generateAssessment(prompt, () =>
          mockAssessmentFromAssignment({
            title: assignment.title,
            subject: assignment.subject,
            dueDate: assignment.dueDate,
            instructions: assignment.instructions ?? undefined,
            inputText: assignment.inputText ?? undefined,
            questionTypes: assignment.questionTypes
          })
        );

        const result = await Result.create({
          assignmentId: assignment._id,
          sections: assessment.sections,
          meta: assessment.meta
        });

        await Assignment.findByIdAndUpdate(assignmentId, {
          status: "completed",
          resultId: result._id,
          lastError: undefined
        });

        await publishAssignmentEvent({
          type: "assignment.completed",
          assignmentId,
          status: "completed",
          progress: 100
        });

        await job.updateProgress(100);

        return { resultId: result._id.toString() };
      } catch (error) {
        const message = error instanceof Error ? error.message : "Generation failed";

        await Assignment.findByIdAndUpdate(assignmentId, {
          status: "failed",
          lastError: message
        });

        await publishAssignmentEvent({
          type: "assignment.failed",
          assignmentId,
          status: "failed",
          error: message
        });

        throw error;
      }
    },
    { connection, concurrency: 2 }
  );

  worker.on("failed", (job, error) => {
    console.error(`Job ${job?.id ?? "unknown"} failed`, error);
  });

  worker.on("completed", (job) => {
    console.log(`Job ${job.id} completed`);
  });
};

start().catch((error) => {
  console.error("Worker failed to start", error);
  process.exit(1);
});
