import { Router } from "express";
const router = Router();

// POST /api/orders/checkout - Create order
router.post("/checkout", (req, res) => {
  const { items, shippingAddress, total } = req.body;
  
  if (!items || !shippingAddress || !total) {
    return res.status(400).json({
      success: false,
      error: "Items, shippingAddress and total are required"
    });
  }
  
  const order = {
    id: "order_" + Date.now(),
    items,
    shippingAddress,
    total,
    status: "pending",
    createdAt: new Date()
  };
  
  res.status(201).json({
    success: true,
    message: "Order created successfully",
    data: order
  });
});

// GET /api/orders - Get orders
router.get("/", (req, res) => {
  const orders = [
    {
      id: "order_1",
      items: [{ productId: "1", name: "Product 1", quantity: 2, price: 100 }],
      total: 200,
      status: "processing",
      createdAt: new Date()
    }
  ];
  
  res.json({
    success: true,
    data: orders
  });
});

export default router;
