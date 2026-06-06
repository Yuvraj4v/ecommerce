# 🛍️ ShopVerse — Full-Stack E-Commerce Application

A production-ready E-Commerce web application built with React + Vite (frontend), Node.js + Express (backend), and MongoDB (database).

---

## 📁 Project Structure

```
ecommerce/
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js      # Signup, login, profile
│   │   ├── cartController.js      # Cart CRUD
│   │   ├── orderController.js     # Order placement, history
│   │   └── productController.js   # Products + search/filter
│   ├── data/
│   │   ├── products.js            # 16 sample products
│   │   └── seeder.js              # DB seeder script
│   ├── middleware/
│   │   ├── auth.js                # JWT middleware
│   │   └── errorHandler.js        # Global error handler
│   ├── models/
│   │   ├── Cart.js                # Cart schema
│   │   ├── Order.js               # Order schema
│   │   ├── Product.js             # Product schema
│   │   └── User.js                # User schema + bcrypt
│   ├── routes/
│   │   ├── authRoutes.js          # /api/auth/*
│   │   ├── cartOrderRoutes.js     # /api/cart/*, /api/orders/*
│   │   └── productRoutes.js       # /api/products/*
│   ├── .env
│   ├── package.json
│   └── server.js                  # Express entry point
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── common/
    │   │   │   ├── ProductCard.jsx
    │   │   │   ├── ProtectedRoute.jsx
    │   │   │   ├── Spinner.jsx
    │   │   │   └── StarRating.jsx
    │   │   └── layout/
    │   │       ├── Footer.jsx
    │   │       └── Navbar.jsx
    │   ├── context/
    │   │   ├── AuthContext.jsx     # Global auth state
    │   │   └── CartContext.jsx     # Global cart state
    │   ├── pages/
    │   │   ├── CartPage.jsx
    │   │   ├── CheckoutPage.jsx
    │   │   ├── DashboardPage.jsx
    │   │   ├── HomePage.jsx
    │   │   ├── LoginPage.jsx
    │   │   ├── NotFoundPage.jsx
    │   │   ├── OrdersPage.jsx      # List + Detail
    │   │   ├── ProductDetailPage.jsx
    │   │   ├── ProductsPage.jsx
    │   │   └── SignupPage.jsx
    │   ├── utils/
    │   │   └── api.js             # Axios instance with interceptors
    │   ├── App.jsx                 # Router + providers
    │   ├── index.css               # Tailwind + custom styles
    │   └── main.jsx
    ├── .env
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js
    └── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+
- **MongoDB** (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- **npm** v9+

---

### 1. Clone / Extract the Project

```bash
# If downloaded as ZIP
unzip ecommerce.zip
cd ecommerce
```

---

### 2. MongoDB Setup

#### Option A: Local MongoDB
```bash
# Install MongoDB Community Edition (macOS)
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community

# Ubuntu/Debian
sudo apt install mongodb
sudo systemctl start mongod
```

#### Option B: MongoDB Atlas (Cloud — Free)
1. Go to [https://cloud.mongodb.com](https://cloud.mongodb.com)
2. Create a free cluster
3. Get your connection string: `mongodb+srv://<user>:<password>@cluster.mongodb.net/ecommerce`

---

### 3. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Configure environment variables
# Edit .env with your values:
nano .env
```

**backend/.env:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=change_this_to_a_long_random_string_in_production
JWT_EXPIRE=30d
NODE_ENV=development
```

```bash
# Seed the database with sample products + demo users
npm run seed

# Start the backend server
npm run dev   # development (auto-restart)
# OR
npm start     # production
```

✅ Backend running at: `http://localhost:5000`
✅ Health check: `http://localhost:5000/api/health`

---

### 4. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Configure environment
# frontend/.env is already set to:
# VITE_API_URL=http://localhost:5000/api
# (no changes needed for local dev)

# Start the frontend dev server
npm run dev
```

✅ Frontend running at: `http://localhost:3000`

---

## 🔐 Demo Credentials

After running `npm run seed` in the backend:

| Role  | Email            | Password  |
|-------|------------------|-----------|
| User  | demo@shop.com    | demo1234  |
| Admin | admin@shop.com   | admin123  |

---

## 📡 API Routes Reference

### Auth — `/api/auth`
| Method | Route                    | Auth | Description          |
|--------|--------------------------|------|----------------------|
| POST   | /signup                  | No   | Register new user    |
| POST   | /login                   | No   | Login & get JWT      |
| GET    | /profile                 | Yes  | Get current user     |
| PUT    | /profile                 | Yes  | Update profile       |
| PUT    | /change-password         | Yes  | Change password      |

### Products — `/api/products`
| Method | Route                    | Auth  | Description             |
|--------|--------------------------|-------|-------------------------|
| GET    | /                        | No    | List with search/filter |
| GET    | /categories              | No    | Get all categories      |
| GET    | /:id                     | No    | Get single product      |
| POST   | /                        | Admin | Create product          |
| PUT    | /:id                     | Admin | Update product          |
| DELETE | /:id                     | Admin | Delete product          |
| POST   | /:id/reviews             | Yes   | Add review              |

**Query Params for GET /products:**
- `search` — full-text search
- `category` — filter by category
- `minPrice` / `maxPrice` — price range
- `sort` — `price-asc`, `price-desc`, `rating`, `popular`
- `page` / `limit` — pagination
- `featured` — true/false

### Cart — `/api/cart`
| Method | Route                    | Auth | Description        |
|--------|--------------------------|------|--------------------|
| GET    | /                        | Yes  | Get user cart      |
| POST   | /add                     | Yes  | Add item to cart   |
| PUT    | /update                  | Yes  | Update quantity    |
| DELETE | /remove/:productId       | Yes  | Remove item        |
| DELETE | /clear                   | Yes  | Clear cart         |

### Orders — `/api/orders`
| Method | Route                    | Auth  | Description          |
|--------|--------------------------|-------|----------------------|
| POST   | /                        | Yes   | Place order          |
| GET    | /my-orders               | Yes   | Get my orders        |
| GET    | /:id                     | Yes   | Get order details    |
| PUT    | /:id/cancel              | Yes   | Cancel order         |
| GET    | /                        | Admin | Get all orders       |
| PUT    | /:id/status              | Admin | Update order status  |

---

## ✨ Features

### Frontend
- 🏠 Modern home page with hero, categories, featured products
- 🔍 Real-time search with suggestions
- 🗂️ Product listing with filters (category, price range, sort)
- 📄 Product detail with image gallery, reviews, related products
- 🛒 Cart with quantity controls and live price updates
- 💳 Checkout with address + payment method selection
- 👤 User dashboard: profile, orders, password change
- 📦 Order tracking with progress stepper
- 📱 Fully responsive (mobile + tablet + desktop)
- ⚡ Loading skeletons, toast notifications, smooth animations

### Backend
- 🔐 JWT authentication with bcrypt password hashing
- 🛡️ Protected routes with role-based access (user/admin)
- 📦 Full CRUD for products, cart, orders
- 🔎 Advanced search with text matching across fields
- 📄 Pagination support
- ⚙️ Global error handler with descriptive messages
- 🌱 Database seeder with 16 real sample products

---

## 🛠️ Tech Stack

| Layer     | Technology              |
|-----------|------------------------|
| Frontend  | React 18 + Vite 5       |
| Styling   | Tailwind CSS 3          |
| Routing   | React Router DOM 6      |
| HTTP      | Axios                   |
| Backend   | Node.js + Express 4     |
| Database  | MongoDB + Mongoose 8    |
| Auth      | JWT + bcryptjs          |
| Dev Tools | Nodemon, Morgan         |
| Toasts    | react-hot-toast         |

---

## 🔧 Production Build

```bash
# Build frontend for production
cd frontend && npm run build
# Output in frontend/dist/

# Run backend in production mode
cd backend
NODE_ENV=production node server.js
```

---

## 📝 Notes

- This app uses Indian Rupees (₹) by default
- Shipping is free on orders above ₹500
- GST is calculated at 18%
- Payment integration is simulated (add Razorpay/Stripe for real payments)
- Images are sourced from Unsplash CDN
