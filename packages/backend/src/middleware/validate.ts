import { Request, Response, NextFunction } from "express";

export const validate = (req: Request, res: Response, next: NextFunction) => {
  // Basic validation example: check if body is JSON
  if (req.method === "POST" || req.method === "PUT") {
    if (!req.is("application/json")) {
      return res
        .status(400)
        .json({ error: "Content-Type must be application/json" });
    }
  }
  next();
};
