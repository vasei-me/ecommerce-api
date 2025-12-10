import dotenv from "dotenv";

dotenv.config();

export const config = {
  PORT: process.env.PORT || 3000,
  MONGODB_URI: process.env.MONGODB_URI || "mongodb://localhost:27017/ecommerce",
  JWT_SECRET:
    process.env.JWT_SECRET ||
    "your-super-secret-jwt-key-change-this-in-production",
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",
  STRIPE: {
    PUBLIC_KEY: process.env.STRIPE_PUBLIC_KEY || "",
    SECRET_KEY: process.env.STRIPE_SECRET_KEY || "",
    WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET || "",
  },
  FRONTEND_URL: process.env.FRONTEND_URL || "http://localhost:3000",
};
