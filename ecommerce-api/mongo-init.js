// MongoDB initialization script
db = db.getSiblingDB("ecommerce");

// Create collections
db.createCollection("users");
db.createCollection("products");
db.createCollection("carts");
db.createCollection("orders");

// Create indexes
db.users.createIndex({ email: 1 }, { unique: true });
db.products.createIndex({ name: "text", description: "text" });
db.products.createIndex({ category: 1 });
db.products.createIndex({ createdAt: -1 });
db.carts.createIndex({ userId: 1 }, { unique: true });
db.orders.createIndex({ userId: 1 });
db.orders.createIndex({ status: 1 });
db.orders.createIndex({ createdAt: -1 });

// Insert sample admin user (password: admin123)
db.users.insertOne({
  email: "admin@example.com",
  password: "$2a$10$N9qo8uLOickgx2ZMRZoMye/.2Xz6Qb0cX8Q7K3Jz5V5Y5JQ6Y5W5y", // bcrypt hash for 'admin123'
  name: "Admin User",
  role: "admin",
  createdAt: new Date(),
  updatedAt: new Date(),
});

// Insert sample products
db.products.insertMany([
  {
    name: "Wireless Bluetooth Headphones",
    description: "High-quality wireless headphones with noise cancellation",
    price: 129.99,
    category: "Electronics",
    stock: 50,
    images: ["headphone1.jpg", "headphone2.jpg"],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "Smart Watch Pro",
    description: "Advanced smartwatch with health monitoring",
    price: 299.99,
    category: "Electronics",
    stock: 30,
    images: ["watch1.jpg"],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    name: "Running Shoes",
    description: "Comfortable running shoes for athletes",
    price: 89.99,
    category: "Sports",
    stock: 100,
    images: ["shoes1.jpg", "shoes2.jpg"],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]);

print("✅ MongoDB initialized successfully!");
