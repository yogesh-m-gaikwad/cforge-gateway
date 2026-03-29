import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export function jwtMiddleware(req: Request, res: Response, next: NextFunction) {
  const auth = req.headers.authorization;

  if (!auth) return next();

  try {
    const token = auth.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    (req as any).user = decoded;
  } catch (e) {
    return res.status(401).json({ error: "Invalid token" });
  }

  next();
}
