import mongoose from "mongoose";
import { config } from "./config";
import User from "./models/User";
import Product from "./models/Product";

async function seedDatabase() {
  try {
    console.log("🌱 Starting database seeding...");
    
    // Connect to MongoDB
    await mongoose.connect(config.MONGODB_URI);
    console.log("✅ Connected to MongoDB");

    // Clear existing data
    console.log("🧹 Clearing existing data...");
    await User.deleteMany({});
    await Product.deleteMany({});

    // Create admin user
    console.log("👑 Creating admin user...");
    const admin = await User.create({
      email: "admin@example.com",
      password: "admin123",
      name: "Admin User",
      role: "admin"
    });

    // Create regular user
    console.log("👤 Creating regular user...");
    const user = await User.create({
      email: "user@example.com",
      password: "password123",
      name: "Test User",
      role: "user"
    });

    // Create products
    console.log("📦 Creating products...");
    const products = await Product.create([
      {
        name: "Laptop",
        description: "High-performance gaming laptop",
        price: 1200,
        category: "Electronics",
        stock: 15,
        images: ["laptop.jpg"]
      },
      {
        name: "Smartphone",
        description: "Latest smartphone with great camera",
        price: 800,
        category: "Electronics",
        stock: 30,
        images: ["phone.jpg"]
      },
      {
        name: "Headphones",
        description: "Noise-cancelling wireless headphones",
        price: 200,
        category: "Electronics",
        stock: 50,
        images: ["headphones.jpg"]
      },
      {
        name: "Book: TypeScript Guide",
        description: "Complete guide to TypeScript",
        price: 40,
        category: "Books",
        stock: 100,
        images: ["book.jpg"]
      }
    ]);

    console.log("🎉 Database seeded successfully!");
    console.log(`📊 Users created: ${await User.countDocuments()}`);
    console.log(`📊 Products created: ${await Product.countDocuments()}`);
    
    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
    process.exit(0);
    
  } catch (error) {
    console.error("❌ Seeding error:", error);
    process.exit(1);
  }
}

// Run seeding
seedDatabase();
