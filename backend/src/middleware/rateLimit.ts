import type { NextFunction, Request, Response } from "express";

const windowMs = 15 * 60 * 1000;
const maxRequests = 10;
const hits = new Map<string, { count: number; resetAt: number }>();

export const rateLimit = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const key = req.ip ?? "unknown";
  const now = Date.now();
  const record = hits.get(key);

  if (!record || now >= record.resetAt) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    next();
    return;
  }

  if (record.count >= maxRequests) {
    res.status(429).json({ error: "Too many requests, please try again later" });
    return;
  }

  record.count += 1;
  next();
};
