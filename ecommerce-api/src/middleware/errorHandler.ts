import { NextFunction, Request, Response } from "express";
import { ApiResponse } from "../types";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error("Error:", err);

  const response: ApiResponse = {
    success: false,
    error: process.env.NODE_ENV === "production" ? "Server error" : err.message,
  };

  res.status(500).json(response);
};

export default errorHandler; // اضافه کردن این خط
