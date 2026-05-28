import { Router } from "express";
import multer from "multer";
import path from "path";
import fs from "fs/promises";
import { z } from "zod";
import { config } from "../config.js";
import { Assignment } from "../models/Assignment.js";
import { Result } from "../models/Result.js";
import { assignmentQueue } from "../queue.js";
import { publishAssignmentEvent } from "../services/events.js";

const router = Router();

const storage = multer.diskStorage({
  destination: config.uploadsDir,
  filename: (_req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_");
    cb(null, `${Date.now()}-${safeName}`);
  }
});

const upload = multer({ storage });

const questionTypeSchema = z.object({
  type: z.string().min(1),
  count: z.coerce.number().int().positive(),
  marks: z.coerce.number().int().positive()
});

const assignmentCreateSchema = z.object({
  title: z.string().min(1).optional(),
  subject: z.string().min(1),
  dueDate: z.string().min(1),
  instructions: z.string().optional(),
  inputText: z.string().optional(),
  questionTypes: z.array(questionTypeSchema).min(1)
});

const parseQuestionTypes = (value: unknown) => {
  if (typeof value === "string") {
    try {
      return JSON.parse(value) as unknown;
    } catch {
      throw new Error("Invalid questionTypes JSON");
    }
  }
  return value;
};

const readTextFromFile = async (file?: Express.Multer.File) => {
  if (!file || file.mimetype !== "text/plain") {
    return undefined;
  }
  const content = await fs.readFile(file.path, "utf-8");
  return content.slice(0, 20000);
};

const safeRemoveFile = async (filePath?: string) => {
  if (!filePath) return;
  try {
    await fs.unlink(filePath);
  } catch (error) {
    const code = error instanceof Error && "code" in error ? (error as NodeJS.ErrnoException).code : undefined;
    if (code !== "ENOENT") {
      console.warn("Failed to remove upload", filePath, error);
    }
  }
};

router.post("/", upload.single("file"), async (req, res) => {
  try {
    const questionTypes = parseQuestionTypes(req.body.questionTypes);
    const parsed = assignmentCreateSchema.safeParse({
      title: req.body.title,
      subject: req.body.subject,
      dueDate: req.body.dueDate,
      instructions: req.body.instructions,
      inputText: req.body.inputText,
      questionTypes
    });

    if (!parsed.success) {
      return res.status(400).json({
        error: "Invalid payload",
        details: parsed.error.flatten()
      });
    }

    const dueDate = new Date(parsed.data.dueDate);
    if (Number.isNaN(dueDate.getTime())) {
      return res.status(400).json({ error: "Invalid dueDate" });
    }

    const fileText = await readTextFromFile(req.file ?? undefined);
    const inputText = [parsed.data.inputText, fileText]
      .filter((value) => value && value.trim().length > 0)
      .join("\n\n");

    const assignment = await Assignment.create({
      title: parsed.data.title ?? "Untitled Assignment",
      subject: parsed.data.subject,
      dueDate,
      instructions: parsed.data.instructions,
      inputText: inputText || undefined,
      questionTypes: parsed.data.questionTypes,
      file: req.file
        ? {
            originalName: req.file.originalname,
            mimeType: req.file.mimetype,
            path: path.resolve(req.file.path),
            size: req.file.size
          }
        : undefined,
      status: "queued"
    });

    await assignmentQueue.add(
      "generate",
      { assignmentId: assignment._id.toString() },
      { attempts: 3, backoff: { type: "exponential", delay: 2000 } }
    );

    await publishAssignmentEvent({
      type: "assignment.queued",
      assignmentId: assignment._id.toString(),
      status: "queued",
      progress: 0
    });

    return res.status(201).json(assignment);
  } catch (error) {
    if (error instanceof Error && error.message === "Invalid questionTypes JSON") {
      return res.status(400).json({ error: error.message });
    }
    return res.status(500).json({ error: "Failed to create assignment" });
  }
});

router.get("/", async (req, res) => {
  const status = typeof req.query.status === "string" ? req.query.status : undefined;
  const filters = status ? { status } : {};
  const assignments = await Assignment.find(filters).sort({ createdAt: -1 }).lean();
  return res.json(assignments);
});

router.get("/:id", async (req, res) => {
  const assignment = await Assignment.findById(req.params.id).lean();
  if (!assignment) {
    return res.status(404).json({ error: "Assignment not found" });
  }

  const result = assignment.resultId
    ? await Result.findById(assignment.resultId).lean()
    : await Result.findOne({ assignmentId: assignment._id }).lean();

  return res.json({ assignment, result });
});

router.post("/:id/regenerate", async (req, res) => {
  const assignment = await Assignment.findById(req.params.id);
  if (!assignment) {
    return res.status(404).json({ error: "Assignment not found" });
  }

  assignment.status = "queued";
  assignment.lastError = undefined;
  await assignment.save();

  await assignmentQueue.add(
    "generate",
    { assignmentId: assignment._id.toString() },
    { attempts: 3, backoff: { type: "exponential", delay: 2000 } }
  );

  await publishAssignmentEvent({
    type: "assignment.queued",
    assignmentId: assignment._id.toString(),
    status: "queued",
    progress: 0
  });

  return res.json(assignment);
});

router.delete("/:id", async (req, res) => {
  const assignment = await Assignment.findById(req.params.id);
  if (!assignment) {
    return res.status(404).json({ error: "Assignment not found" });
  }

  await safeRemoveFile(assignment.file?.path);
  await Result.deleteMany({ assignmentId: assignment._id });
  await assignment.deleteOne();

  return res.json({ ok: true });
});

export default router;
