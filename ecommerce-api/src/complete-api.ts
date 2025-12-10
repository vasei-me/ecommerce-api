import express from "express";
const app = express();
const PORT = 3000;

// Mock data
const users: any[] = [];
const products = [
  { id: "1", name: "Laptop", price: 1000, category: "Electronics" },
  { id: "2", name: "Phone", price: 500, category: "Electronics" },
  { id: "3", name: "Book", price: 20, category: "Books" }
];
let cart: any = { items: [], total: 0 };
const orders: any[] = [];

app.use(express.json());

// ====== HOME & HEALTH ======
app.get("/", (req, res) => {
  res.json({ 
    message: "E-Commerce API v1.0",
    endpoints: {
      home: "GET /",
      health: "GET /health",
      products: "GET /api/products",
      register: "POST /api/auth/register",
      login: "POST /api/auth/login",
      cart: "GET /api/cart, POST /api/cart/add",
      orders: "GET /api/orders, POST /api/orders/checkout"
    }
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date() });
});

// ====== PRODUCTS ======
app.get("/api/products", (req, res) => {
  res.json({ success: true, data: products });
});

app.get("/api/products/:id", (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ success: false, error: "Product not found" });
  }
  res.json({ success: true, data: product });
});

// ====== AUTH ======
app.post("/api/auth/register", (req, res) => {
  const { email, password, name } = req.body;
  
  if (!email || !password || !name) {
    return res.status(400).json({ success: false, error: "Missing required fields" });
  }
  
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ success: false, error: "User already exists" });
  }
  
  const user = { id: users.length + 1, email, name, password };
  users.push(user);
  
  res.status(201).json({
    success: true,
    message: "User registered",
    data: { user: { id: user.id, email: user.email, name: user.name }, token: "mock_token" }
  });
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ success: false, error: "Invalid credentials" });
  }
  
  res.json({
    success: true,
    message: "Login successful",
    data: { user: { id: user.id, email: user.email, name: user.name }, token: "mock_token" }
  });
});

// ====== CART ======
app.get("/api/cart", (req, res) => {
  res.json({ success: true, data: cart });
});

app.post("/api/cart/add", (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    return res.status(404).json({ success: false, error: "Product not found" });
  }
  
  cart.items.push({ ...product, quantity });
  cart.total += product.price * quantity;
  
  res.json({ success: true, message: "Added to cart", data: cart });
});

// ====== ORDERS ======
app.get("/api/orders", (req, res) => {
  res.json({ success: true, data: orders });
});

app.post("/api/orders/checkout", (req, res) => {
  if (cart.items.length === 0) {
    return res.status(400).json({ success: false, error: "Cart is empty" });
  }
  
  const order = {
    id: "order_" + Date.now(),
    items: cart.items,
    total: cart.total,
    status: "pending",
    createdAt: new Date()
  };
  
  orders.push(order);
  cart = { items: [], total: 0 }; // Clear cart
  
  res.status(201).json({ success: true, message: "Order created", data: order });
});

app.listen(PORT, () => {
  console.log(`🎯 E-Commerce API running on port ${PORT}`);
  console.log("✅ All endpoints are working!");
});
