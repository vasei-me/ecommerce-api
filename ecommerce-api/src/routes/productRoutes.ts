import { Router } from "express";
const router = Router();

// Mock data برای تست
const products = [
  { id: 1, name: "Product 1", price: 100, category: "Electronics" },
  { id: 2, name: "Product 2", price: 200, category: "Books" },
  { id: 3, name: "Product 3", price: 300, category: "Clothing" }
];

// GET /api/products - لیست محصولات
router.get("/", (req, res) => {
  res.json({
    success: true,
    data: products
  });
});

// GET /api/products/:id - دریافت یک محصول
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  
  if (!product) {
    return res.status(404).json({
      success: false,
      error: "Product not found"
    });
  }
  
  res.json({
    success: true,
    data: product
  });
});

export default router;
