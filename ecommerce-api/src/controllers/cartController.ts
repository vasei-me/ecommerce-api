import { Request, Response } from "express";
import { Cart, Product } from "../models";
import { ApiResponse } from "../types";

export const getCart = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;

    let cart = await Cart.findOne({ user: userId }).populate("items.product");

    if (!cart) {
      cart = await Cart.create({ user: userId, items: [] });
    }

    const response: ApiResponse = {
      success: true,
      data: cart,
    };

    res.json(response);
  } catch (error) {
    const response: ApiResponse = {
      success: false,
      error: "خطا در دریافت سبد خرید",
    };
    res.status(500).json(response);
  }
};

export const addToCart = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { productId, quantity = 1 } = req.body;

    // Check product exists and has stock
    const product = await Product.findById(productId);
    if (!product) {
      const response: ApiResponse = {
        success: false,
        error: "محصول یافت نشد",
      };
      return res.status(404).json(response);
    }

    if (product.stock < quantity) {
      const response: ApiResponse = {
        success: false,
        error: "موجودی محصول کافی نیست",
      };
      return res.status(400).json(response);
    }

    // Get or create cart
    let cart = await Cart.findOne({ user: userId });
    if (!cart) {
      cart = await Cart.create({ user: userId, items: [] });
    }

    // Check if product already in cart
    const existingItemIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId
    );

    if (existingItemIndex > -1) {
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      cart.items.push({ product: productId, quantity });
    }

    await cart.save();
    await cart.populate("items.product");

    const response: ApiResponse = {
      success: true,
      message: "محصول به سبد خرید اضافه شد",
      data: cart,
    };

    res.json(response);
  } catch (error) {
    const response: ApiResponse = {
      success: false,
      error: "خطا در افزودن به سبد خرید",
    };
    res.status(500).json(response);
  }
};

export const updateCartItem = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { productId } = req.params;
    const { quantity } = req.body;

    const cart = await Cart.findOne({ user: userId });
    if (!cart) {
      const response: ApiResponse = {
        success: false,
        error: "سبد خرید یافت نشد",
      };
      return res.status(404).json(response);
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId
    );

    if (itemIndex === -1) {
      const response: ApiResponse = {
        success: false,
        error: "محصول در سبد خرید یافت نشد",
      };
      return res.status(404).json(response);
    }

    if (quantity < 1) {
      cart.items.splice(itemIndex, 1);
    } else {
      cart.items[itemIndex].quantity = quantity;
    }

    await cart.save();
    await cart.populate("items.product");

    const response: ApiResponse = {
      success: true,
      message: "سبد خرید به‌روزرسانی شد",
      data: cart,
    };

    res.json(response);
  } catch (error) {
    const response: ApiResponse = {
      success: false,
      error: "خطا در به‌روزرسانی سبد خرید",
    };
    res.status(500).json(response);
  }
};

export const removeFromCart = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;
    const { productId } = req.params;

    const cart = await Cart.findOne({ user: userId });
    if (!cart) {
      const response: ApiResponse = {
        success: false,
        error: "سبد خرید یافت نشد",
      };
      return res.status(404).json(response);
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );

    await cart.save();
    await cart.populate("items.product");

    const response: ApiResponse = {
      success: true,
      message: "محصول از سبد خرید حذف شد",
      data: cart,
    };

    res.json(response);
  } catch (error) {
    const response: ApiResponse = {
      success: false,
      error: "خطا در حذف از سبد خرید",
    };
    res.status(500).json(response);
  }
};

export const clearCart = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;

    const cart = await Cart.findOne({ user: userId });
    if (!cart) {
      const response: ApiResponse = {
        success: false,
        error: "سبد خرید یافت نشد",
      };
      return res.status(404).json(response);
    }

    cart.items = [];
    await cart.save();

    const response: ApiResponse = {
      success: true,
      message: "سبد خرید خالی شد",
      data: cart,
    };

    res.json(response);
  } catch (error) {
    const response: ApiResponse = {
      success: false,
      error: "خطا در خالی کردن سبد خرید",
    };
    res.status(500).json(response);
  }
};
export default {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
};
