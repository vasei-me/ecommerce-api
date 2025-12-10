import { Router } from "express";
const router = Router();

// Mock cart data
let cart = {
  items: [
    { productId: "1", name: "Product 1", price: 100, quantity: 2 },
    { productId: "2", name: "Product 2", price: 200, quantity: 1 }
  ],
  total: 400
};

// GET /api/cart - Get cart
router.get("/", (req, res) => {
  res.json({
    success: true,
    data: cart
  });
});

// POST /api/cart/add - Add to cart
router.post("/add", (req, res) => {
  const { productId, quantity = 1 } = req.body;
  
  if (!productId) {
    return res.status(400).json({
      success: false,
      error: "Product ID is required"
    });
  }
  
  // Mock: add to cart
  const newItem = {
    productId,
    name: `Product ${productId}`,
    price: 100,
    quantity
  };
  
  cart.items.push(newItem);
  cart.total += newItem.price * newItem.quantity;
  
  res.json({
    success: true,
    message: "Item added to cart",
    data: cart
  });
});

export default router;
