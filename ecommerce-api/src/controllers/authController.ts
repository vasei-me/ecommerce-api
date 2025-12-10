import { Request, Response } from "express";
import User from "../models/User";
import { ApiResponse } from "../types";
import { JwtService } from "../utils/jwt";

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password, name } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      const response: ApiResponse = {
        success: false,
        error: "User already exists",
      };
      return res.status(400).json(response);
    }

    // Create user
    const user = await User.create({
      email,
      password,
      name,
    });

    // Generate JWT token
    const token = JwtService.generateToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    const response: ApiResponse = {
      success: true,
      message: "Registration successful",
      data: {
        user: user.toJSON(),
        token,
      },
    };

    res.status(201).json(response);
  } catch (error) {
    console.error("Registration error:", error);
    const response: ApiResponse = {
      success: false,
      error: "Registration failed",
    };
    res.status(500).json(response);
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      const response: ApiResponse = {
        success: false,
        error: "Invalid email or password",
      };
      return res.status(401).json(response);
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      const response: ApiResponse = {
        success: false,
        error: "Invalid email or password",
      };
      return res.status(401).json(response);
    }

    // Generate JWT token
    const token = JwtService.generateToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    const response: ApiResponse = {
      success: true,
      message: "Login successful",
      data: {
        user: user.toJSON(),
        token,
      },
    };

    res.json(response);
  } catch (error) {
    console.error("Login error:", error);
    const response: ApiResponse = {
      success: false,
      error: "Login failed",
    };
    res.status(500).json(response);
  }
};

export const getProfile = async (req: Request, res: Response) => {
  try {
    const user = await User.findById((req as any).user.userId);

    if (!user) {
      const response: ApiResponse = {
        success: false,
        error: "User not found",
      };
      return res.status(404).json(response);
    }

    const response: ApiResponse = {
      success: true,
      data: user.toJSON(),
    };

    res.json(response);
  } catch (error) {
    const response: ApiResponse = {
      success: false,
      error: "Error fetching profile",
    };
    res.status(500).json(response);
  }
};

export default {
  register,
  login,
  getProfile,
};
