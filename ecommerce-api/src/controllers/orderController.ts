import { Request, Response } from "express";
import { ApiResponse } from "../types";

export const createOrder = async (req: Request, res: Response) => {
  try {
    const { items, shippingAddress, total } = req.body;
    
    // در اینجا معمولاً در دیتابیس ذخیره می‌شود
    const mockOrder = {
      id: "order_" + Date.now(),
      items,
      shippingAddress,
      total,
      status: "pending",
      paymentStatus: "pending",
      createdAt: new Date()
    };

    const response: ApiResponse = {
      success: true,
      message: "Order created successfully",
      data: mockOrder
    };

    res.status(201).json(response);
  } catch (error) {
    const response: ApiResponse = {
      success: false,
      error: "Error creating order"
    };
    res.status(500).json(response);
  }
};

export const getOrders = async (req: Request, res: Response) => {
  try {
    const mockOrders = [
      {
        id: "order_1",
        items: [{ product: "prod_1", quantity: 2 }],
        total: 200,
        status: "processing",
        createdAt: new Date()
      }
    ];

    const response: ApiResponse = {
      success: true,
      data: mockOrders
    };

    res.json(response);
  } catch (error) {
    const response: ApiResponse = {
      success: false,
      error: "Error fetching orders"
    };
    res.status(500).json(response);
  }
};

export default {
  createOrder,
  getOrders
};
