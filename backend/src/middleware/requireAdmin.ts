import type { NextFunction, Request, Response } from "express";
import { appConfig } from "../config/app";

export const requireAdmin = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const providedKey = req.header("x-api-key");

  if (!appConfig.adminApiKey || !providedKey || providedKey !== appConfig.adminApiKey) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  next();
};
