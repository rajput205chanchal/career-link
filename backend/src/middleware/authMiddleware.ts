import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  user?: any;
  body: any;
  params: any;
}

export function verifyUser(req: AuthRequest, res: Response, next: NextFunction) {
  const SECRET_KEY = process.env.JWT_SECRET;

  if (!SECRET_KEY) {
    return res.status(500).json({ message: "JWT_SECRET is not configured on server", success: false });
  }

  const authHeader = req.headers["authorization"];
  const token = authHeader?.startsWith("Bearer ") 
    ? authHeader.split(" ")[1] 
    : authHeader;

  if (!token) {
    return res.status(401).json({ message: "No token provided", success: false });
  }

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "Failed to authenticate token", success: false });
    }

    if (!decoded) {
      return res.status(401).json({ message: "Invalid token", success: false });
    }

    req.user = decoded;
    next();
  });
}
