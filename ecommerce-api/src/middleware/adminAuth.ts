import { NextFunction, Response } from "express";
import { AuthRequest } from "../types";

export const adminAuth = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({
      success: false,
      error: "Access denied. Admin only.",
    });
  }
  next();
};

export default adminAuth; // اضافه کردن این خط
