import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { config } from "../config";

export class Password {
  static async hash(password: string): Promise<string> {
    return await bcrypt.hash(password, 10);
  }

  static async compare(
    storedPassword: string,
    suppliedPassword: string
  ): Promise<boolean> {
    return await bcrypt.compare(suppliedPassword, storedPassword);
  }
}

export class Token {
  static generate(userId: string, email: string, role: string): string {
    return jwt.sign({ userId, email, role }, config.JWT_SECRET, {
      expiresIn: "7d",
    });
  }

  static verify(token: string) {
    return jwt.verify(token, config.JWT_SECRET);
  }
}

export class ApiError extends Error {
  statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.name = "ApiError";
  }
}
