import type { NextFunction, Request, Response } from "express";
import { env } from "../config/env.js";

export const logger = (req: Request, _res: Response, next: NextFunction) => {
  console.log(`${req.method} ${req.originalUrl} -- ${new Date().toISOString()}`);
  next();
};

export const notFound = (req: Request, res: Response) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found` });
};

export const errorHandler = (
  err: Error & { status?: number },
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  console.error(err);
  const status = err.status ?? 500;
  const message =
    status === 500 && env.NODE_ENV === "production" ? "Internal server error" : err.message;
  res.status(status).json({ message });
};
