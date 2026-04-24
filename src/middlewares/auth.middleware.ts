import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { ENV } from "@/config/env";

export interface AuthRequest extends Request {
  user?: { id: string; role: string };
}

export const requireAuth = (req: AuthRequest, res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader?.startsWith("Bearer ")) {
    res.status(401).json({ status: "error", message: "Unauthorized. Token missing." });
    return;
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, ENV.JWT_SECRET as string) as { id: string; role: string };
    req.user = decoded;
    next();
  } catch (err) {
    res.status(403).json({ status: "error", message: "Forbidden. Invalid or expired token." });
    return;
  }
};
