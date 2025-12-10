# 🛍️ E-Commerce API

A modern, scalable, and fully-featured E-Commerce API built with **TypeScript, Express.js, and MongoDB**. This project provides a complete backend solution for online shopping platforms with secure authentication, product management, shopping cart, and order processing.

## ✨ Features

- **🔐 Secure Authentication**

  - JWT-based authentication with refresh tokens
  - Password hashing using bcrypt
  - Role-based authorization (User/Admin)

- **📦 Product Management**

  - Full CRUD operations for products
  - Product categorization and filtering
  - Inventory management
  - Search and pagination

- **🛒 Shopping Cart System**

  - Persistent cart storage in MongoDB
  - Real-time cart updates
  - Cart validation and stock checks

- **📋 Order Processing**

  - Complete order lifecycle management
  - Order history for users
  - Order status tracking

- **⚡ Modern Tech Stack**
  - TypeScript for type safety
  - Express.js framework
  - MongoDB with Mongoose ODM
  - Environment-based configuration

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/vasei-me/ecommerce-api.git
cd ecommerce-api
```

2. **Install dependencies**

```bash
npm install
```

3. **Configure environment variables**

```bash
cp .env.example .env
```

Edit `.env` file:

```env
PORT=8438
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_super_secret_jwt_key_here
JWT_REFRESH_SECRET=your_refresh_token_secret_here
NODE_ENV=development
```

4. **Start the development server**

```bash
npm run dev
```

The API will be running at `http://localhost:8438`

## 📚 API Documentation

### Base URL

```
http://localhost:8438/api
```

### Authentication Endpoints

| Method | Endpoint         | Description          | Auth Required |
| ------ | ---------------- | -------------------- | ------------- |
| POST   | `/auth/register` | Register new user    | No            |
| POST   | `/auth/login`    | Login user           | No            |
| POST   | `/auth/refresh`  | Refresh access token | Yes           |
| POST   | `/auth/logout`   | Logout user          | Yes           |
| GET    | `/auth/profile`  | Get user profile     | Yes           |

### Product Endpoints

| Method | Endpoint                       | Description                        | Auth Required |
| ------ | ------------------------------ | ---------------------------------- | ------------- |
| GET    | `/products`                    | Get all products (with pagination) | No            |
| GET    | `/products/:id`                | Get single product                 | No            |
| GET    | `/products/category/:category` | Get products by category           | No            |
| POST   | `/products`                    | Create new product                 | Admin         |
| PUT    | `/products/:id`                | Update product                     | Admin         |
| DELETE | `/products/:id`                | Delete product                     | Admin         |

### Cart Endpoints

| Method | Endpoint               | Description               | Auth Required |
| ------ | ---------------------- | ------------------------- | ------------- |
| GET    | `/cart`                | Get user's cart           | Yes           |
| POST   | `/cart/add`            | Add item to cart          | Yes           |
| PUT    | `/cart/update/:itemId` | Update cart item quantity | Yes           |
| DELETE | `/cart/remove/:itemId` | Remove item from cart     | Yes           |
| DELETE | `/cart/clear`          | Clear entire cart         | Yes           |

### Order Endpoints

| Method | Endpoint             | Description       | Auth Required |
| ------ | -------------------- | ----------------- | ------------- |
| POST   | `/orders`            | Create new order  | Yes           |
| GET    | `/orders`            | Get user's orders | Yes           |
| GET    | `/orders/:id`        | Get order details | Yes           |
| PUT    | `/orders/:id/cancel` | Cancel order      | Yes           |

## 🗄️ Database Models

### User Model

```typescript
{
  email: string;
  password: string;
  name: string;
  role: 'user' | 'admin';
  refreshToken?: string;
  createdAt: Date;
}
```

### Product Model

```typescript
{
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  images: string[];
  createdAt: Date;
}
```

### Cart Model

```typescript
{
  userId: ObjectId;
  items: [{
    productId: ObjectId;
    quantity: number;
    price: number;
  }];
  total: number;
}
```

### Order Model

```typescript
{
  userId: ObjectId;
  items: [{
    productId: ObjectId;
    quantity: number;
    price: number;
  }];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: object;
  paymentMethod: string;
  createdAt: Date;
}
```

## 🛠️ Project Structure

```
ecommerce-api/
├── src/
│   ├── controllers/           # Business logic
│   │   ├── authController.ts
│   │   ├── productController.ts
│   │   ├── cartController.ts
│   │   └── orderController.ts
│   ├── models/               # MongoDB schemas
│   │   ├── User.ts
│   │   ├── Product.ts
│   │   ├── Cart.ts
│   │   └── Order.ts
│   ├── routes/               # API routes
│   │   ├── auth.routes.ts
│   │   ├── product.routes.ts
│   │   ├── cart.routes.ts
│   │   └── order.routes.ts
│   ├── middleware/           # Custom middleware
│   │   ├── auth.ts
│   │   ├── errorHandler.ts
│   │   └── validate.ts
│   ├── utils/                # Helper functions
│   │   ├── jwt.ts
│   │   ├── validation.ts
│   │   └── logger.ts
│   ├── config/              # Configuration
│   │   └── database.ts
│   ├── types/               # TypeScript types
│   │   └── index.ts
│   └── index.ts            # Application entry point
├── .env                    # Environment variables
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## 🔧 Scripts

- `npm run dev` - Start development server with hot reload
- `npm start` - Start production server
- `npm run build` - Build TypeScript project
- `npm run lint` - Run ESLint
- `npm test` - Run tests (to be implemented)

## 🧪 Testing with Postman

### 1. Register a new user

```http
POST http://localhost:8438/api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

### 2. Login

```http
POST http://localhost:8438/api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### 3. Get products

```http
GET http://localhost:8438/api/products
Authorization: Bearer YOUR_JWT_TOKEN
```

### 4. Add to cart

```http
POST http://localhost:8438/api/cart/add
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "productId": "product_id_here",
  "quantity": 2
}
```

## 🌐 Deployment

### Deploy to Heroku

```bash
# Add MongoDB Atlas URI
heroku config:set MONGODB_URI=your_mongodb_atlas_uri
heroku config:set JWT_SECRET=your_jwt_secret

# Deploy
git push heroku main
```

### Deploy with Docker

```bash
# Build image
docker build -t ecommerce-api .

# Run container
docker run -p 8438:8438 --env-file .env ecommerce-api
```

## 📦 Environment Variables

| Variable           | Description               | Default     |
| ------------------ | ------------------------- | ----------- |
| PORT               | Server port               | 8438        |
| MONGODB_URI        | MongoDB connection string | -           |
| JWT_SECRET         | Secret for access tokens  | -           |
| JWT_REFRESH_SECRET | Secret for refresh tokens | -           |
| NODE_ENV           | Environment mode          | development |

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token expiration
- Refresh token rotation
- Input validation and sanitization
- CORS configuration
- Helmet.js for security headers
- Rate limiting

Project URL:https://roadmap.sh/projects/ecommerce-api
