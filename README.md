# 🛍️ ShopVerse – Full-Stack E-Commerce Platform

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&style=for-the-badge)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&style=for-the-badge)
![JWT](https://img.shields.io/badge/Auth-JWT-orange?style=for-the-badge)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-06B6D4?logo=tailwindcss&style=for-the-badge)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&style=for-the-badge)
![Render](https://img.shields.io/badge/Render-46E3B7?logo=render&style=for-the-badge)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

A modern and scalable **Full-Stack E-Commerce Application** built using **React, Node.js, Express, and MongoDB**. ShopVerse delivers a complete online shopping experience with secure authentication, product browsing, cart management, checkout flow, and order tracking.

---

## 🚀 Live Demo

| Component | Link | Status |
|-----------|------|--------|
| 🌐 **Frontend** | https://ecommerce-two-delta-14.vercel.app | 🟢 Live |
| ⚙️ **Backend API** | https://shopverse-backend-ao93.onrender.com/api | 🟢 Live |
| ❤️ **Health Check** | https://shopverse-backend-ao93.onrender.com/api/health | 🟢 Live |
| 📦 **Products API** | https://shopverse-backend-ao93.onrender.com/api/products | 🟢 Live |

> **Note:** The backend root URL (`/`) intentionally returns a 404 response. Use the `/api` endpoints listed above for all API interactions.

---

## 🌟 Highlights

| Feature | Description |
|---------|-------------|
| 🏗️ **Full-Stack MERN** | Complete end-to-end application |
| 🔐 **JWT Authentication** | Secure token-based auth system |
| 👥 **Role-Based Access** | User & Admin roles with permissions |
| 🔍 **Smart Search** | Product search with filters & pagination |
| 🛒 **Shopping Cart** | Dynamic cart management |
| 📦 **Order System** | Complete order lifecycle management |
| 📱 **Responsive Design** | Works on all devices |
| 🚀 **Production Ready** | Deployed on Vercel + Render |

---

## 📸 Screenshots

| Home Page | Products Page |
|-----------|---------------|
| ![alt text](image.png) | ![alt text](image-1.png) |

| Product Details | Shopping Cart |
|----------------|---------------|
| ![alt text](image-2.png) | ![alt text](image-3.png) |

| User Dashboard |
|----------------|
| ![alt text](image-4.png) |

---

## ✨ Features

### 🔐 Authentication & Authorization

- ✅ User Registration & Login
- ✅ JWT-Based Authentication
- ✅ Password Hashing with bcrypt
- ✅ Protected Routes & Navigation
- ✅ Role-Based Access Control (User/Admin)
- ✅ Profile Management
- ✅ Password Update Functionality

### 🛍️ Product Management

- ✅ Product Listing with Grid Layout
- ✅ Product Details Page
- ✅ Featured Products Section
- ✅ Category Filtering
- ✅ Price Range Filtering
- ✅ Product Search Functionality
- ✅ Product Reviews & Ratings
- ✅ Pagination Support

### 🛒 Shopping Cart

- ✅ Add Products to Cart
- ✅ Remove Products from Cart
- ✅ Quantity Management
- ✅ Dynamic Price Updates
- ✅ Persistent Cart Storage
- ✅ Cart Summary & Total

### 📦 Order Management

- ✅ Place New Orders
- ✅ View Order History
- ✅ Order Details Page
- ✅ Order Tracking Status
- ✅ Order Cancellation
- ✅ Order Confirmation

### 📱 Responsive UI

- ✅ Mobile-First Design
- ✅ Tablet Optimized Layout
- ✅ Desktop Optimized Experience
- ✅ Loading States & Skeletons
- ✅ Toast Notifications
- ✅ Smooth Animations

---

## 🛠️ Tech Stack

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.x | UI Framework |
| Vite | 5.x | Build Tool |
| React Router DOM | 6.x | Routing |
| Axios | 1.x | HTTP Client |
| Tailwind CSS | 3.x | Styling |
| React Hot Toast | 2.x | Notifications |

### Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | 18.x | Runtime |
| Express.js | 4.x | Web Framework |
| MongoDB Atlas | - | Database |
| Mongoose | 8.x | ODM |
| JWT | 9.x | Authentication |
| bcryptjs | 2.x | Password Hashing |

### Development Tools

- Nodemon
- Morgan
- Postman

---

## ☁️ Deployment

| Service | Platform | Purpose |
|---------|----------|---------|
| Frontend | Vercel | React App Hosting |
| Backend | Render | Node.js API Hosting |
| Database | MongoDB Atlas | Cloud Database |

---

## 📈 Project Statistics

- 📊 20+ REST API Endpoints
- 🔐 JWT Authentication System
- 👥 User & Admin Roles
- 🔍 Full-Text Search with Filters
- 🛒 Dynamic Cart Management
- 📦 Complete Order Lifecycle
- 📱 Responsive Design
- 💾 MongoDB Atlas Integration
- 🚀 Production Ready

---

## 📂 Project Structure

```bash
ShopVerse/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   └── layout/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── data/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
├── screenshots/
│   ├── home.png
│   ├── products.png
│   ├── product-details.png
│   ├── cart.png
│   └── dashboard.png
│
└── README.md
```

---

## ⚙️ Installation & Setup

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/shopverse.git
cd shopverse
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRE=30d
NODE_ENV=development
```

### Seed the Database

```bash
npm run seed
```

### Start Backend Server

```bash
npm run dev
```

Backend will run at:

```text
http://localhost:5000
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will run at:

```text
http://localhost:3000
```

---

## 🔐 Demo Credentials

### User Account

```text
Email: demo@shop.com
Password: demo1234
```

### Admin Account

```text
Email: admin@shop.com
Password: admin123
```

---

## 📡 API Endpoints

### Authentication

```http
POST /api/auth/signup
POST /api/auth/login
GET  /api/auth/profile
PUT  /api/auth/profile
PUT  /api/auth/change-password
```

### Products

```http
GET    /api/products
GET    /api/products/categories
GET    /api/products/:id
POST   /api/products
PUT    /api/products/:id
DELETE /api/products/:id
POST   /api/products/:id/reviews
```

### Cart

```http
GET    /api/cart
POST   /api/cart/add
PUT    /api/cart/update
DELETE /api/cart/remove/:productId
DELETE /api/cart/clear
```

### Orders

```http
POST /api/orders
GET  /api/orders/my-orders
GET  /api/orders/:id
PUT  /api/orders/:id/cancel
```

---

## 🔮 Future Improvements

- Razorpay Integration
- Stripe Integration
- Wishlist Feature
- Email Notifications
- Inventory Management
- Product Recommendations
- Admin Analytics Dashboard
- Sales Reporting

---

## 👨‍💻 Author

### Yuvraj Chauhan

- B.Tech CSE Student
- Full Stack Developer
- React Enthusiast
- Data Structures & Algorithms Learner

---

⭐ If you found this project helpful, consider giving it a star on GitHub!