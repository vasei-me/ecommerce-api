import { NextFunction, Response } from "express";
import { AuthRequest } from "../types";
import { JwtService } from "../utils/jwt";

export const auth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = JwtService.extractToken(req.headers.authorization);

    if (!token) {
      return res.status(401).json({
        success: false,
        error: "Authentication required",
      });
    }

    const payload = JwtService.verifyToken(token);
    req.user = payload;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      error: "Invalid or expired token",
    });
  }
};

export default auth; // اضافه کردن این خط
