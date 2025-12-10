import { Request } from "express";

export interface IUser {
  _id?: string;
  id?: string;
  email: string;
  password: string;
  name: string;
  role: "user" | "admin";
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IProduct {
  _id?: string;
  id?: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  images: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ICartItem {
  product: string | IProduct;
  quantity: number;
}

export interface ICart {
  _id?: string;
  id?: string;
  user: string | IUser;
  items: ICartItem[];
  total: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IShippingAddress {
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface IOrder {
  _id?: string;
  id?: string;
  user: string | IUser;
  items: ICartItem[];
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  paymentStatus: "pending" | "paid" | "failed";
  paymentId?: string;
  shippingAddress: IShippingAddress;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
    role: string;
  };
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}
