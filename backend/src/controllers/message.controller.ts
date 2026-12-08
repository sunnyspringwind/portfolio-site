import type { Request, Response } from "express";
import mongoose from "mongoose";
import Message from "../models/message.schema";

interface MessageRequestBody {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

const errorMessage = (error: unknown) =>
  error instanceof Error ? error.message : "Unknown error";

const asString = (value: unknown) => (typeof value === "string" ? value.trim() : "");

const validateMessage = (body: MessageRequestBody) => {
  const name = asString(body.name);
  const email = asString(body.email);
  const subject = asString(body.subject);
  const message = asString(body.message);

  if (name.length < 2 || name.length > 50) return "Invalid name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return "Invalid email";
  if (subject.length < 3 || subject.length > 100) return "Invalid subject";
  if (message.length < 10 || message.length > 1000) return "Invalid message";

  return { name, email, subject, message };
};

const createMessage = async (
  req: Request<{}, {}, MessageRequestBody>,
  res: Response
) => {
  const valid = validateMessage(req.body);
  if (typeof valid === "string") {
    res.status(400).json({ error: valid });
    return;
  }

  try {
    const created = await Message.create(valid);
    res.status(201).json({
      id: created._id,
      name: created.name,
      email: created.email,
      subject: created.subject,
      message: created.message,
      dateCreated: created.dateCreated,
    });
  } catch (error) {
    console.error("Failed to create message:", error);
    res.status(500).json({ error: "Unable to save message" });
  }
};

const getAllMessage = async (_req: Request, res: Response) => {
  try {
    const messages = await Message.find().select("-__v");
    res.status(200).json(messages);
  } catch (error) {
    console.error("Failed to list messages:", error);
    res.status(500).json({ error: "Unable to list messages" });
  }
};

export const deleteMessageLogic = async (req: Request, res: Response) => {
  const { id } = req.params;

  if (!id || !mongoose.isValidObjectId(id)) {
    res.status(400).json({ error: "A valid ID is required" });
    return;
  }

  try {
    const deleted = await Message.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ error: "Message not found" });
      return;
    }
    res.status(204).end();
  } catch (error) {
    console.error("Failed to delete message:", errorMessage(error));
    res.status(500).json({ error: "Unable to delete message" });
  }
};

export const deleteMessage = deleteMessageLogic;

export { createMessage, getAllMessage };
