import { Request, Response } from "express";
import { Product } from "../models";
import { ApiResponse } from "../types";

export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const {
      page = 1,
      limit = 10,
      category,
      search,
      minPrice,
      maxPrice,
    } = req.query;

    const query: any = {};

    if (category) {
      query.category = category;
    }

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    const products = await Product.find(query)
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit))
      .sort({ createdAt: -1 });

    const total = await Product.countDocuments(query);

    const response: ApiResponse = {
      success: true,
      data: {
        products,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total,
          pages: Math.ceil(total / Number(limit)),
        },
      },
    };

    res.json(response);
  } catch (error) {
    const response: ApiResponse = {
      success: false,
      error: "خطا در دریافت محصولات",
    };
    res.status(500).json(response);
  }
};

export const getProductById = async (req: Request, res: Response) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      const response: ApiResponse = {
        success: false,
        error: "محصول یافت نشد",
      };
      return res.status(404).json(response);
    }

    const response: ApiResponse = {
      success: true,
      data: product,
    };

    res.json(response);
  } catch (error) {
    const response: ApiResponse = {
      success: false,
      error: "خطا در دریافت محصول",
    };
    res.status(500).json(response);
  }
};

export const createProduct = async (req: Request, res: Response) => {
  try {
    const product = await Product.create(req.body);

    const response: ApiResponse = {
      success: true,
      message: "محصول با موفقیت ایجاد شد",
      data: product,
    };

    res.status(201).json(response);
  } catch (error) {
    const response: ApiResponse = {
      success: false,
      error: "خطا در ایجاد محصول",
    };
    res.status(500).json(response);
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      const response: ApiResponse = {
        success: false,
        error: "محصول یافت نشد",
      };
      return res.status(404).json(response);
    }

    const response: ApiResponse = {
      success: true,
      message: "محصول با موفقیت به‌روزرسانی شد",
      data: product,
    };

    res.json(response);
  } catch (error) {
    const response: ApiResponse = {
      success: false,
      error: "خطا در به‌روزرسانی محصول",
    };
    res.status(500).json(response);
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      const response: ApiResponse = {
        success: false,
        error: "محصول یافت نشد",
      };
      return res.status(404).json(response);
    }

    const response: ApiResponse = {
      success: true,
      message: "محصول با موفقیت حذف شد",
    };

    res.json(response);
  } catch (error) {
    const response: ApiResponse = {
      success: false,
      error: "خطا در حذف محصول",
    };
    res.status(500).json(response);
  }
};
export default {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
