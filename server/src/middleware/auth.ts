import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const requireAuth = (req: Request & { user?: any }, res: Response, next: NextFunction) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: "Unauthorized" });
  const parts = auth.split(" ");
  if (parts.length !== 2) return res.status(401).json({ message: "Unauthorized" });
  try {
    const payload = jwt.verify(parts[1], process.env.JWT_SECRET || "secret");
    req.user = payload as any;
    next();
  } catch (e) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};
