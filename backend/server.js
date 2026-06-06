const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');

dotenv.config();

const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const { cartRouter, orderRouter } = require('./routes/cartOrderRoutes');

// Connect to MongoDB
connectDB();

const app = express();

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({ origin: '*', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
if (process.env.NODE_ENV === 'development') app.use(morgan('dev'));

// ─── API Routes ───────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRouter);
app.use('/api/orders', orderRouter);

// ─── Health Check ─────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'ShopVerse API is running 🚀', env: process.env.NODE_ENV });
});

// ─── API Root Documentation ───────────────────────────────────────────────────
app.get('/api', (req, res) => {
  res.json({
    success: true,
    name: 'ShopVerse API',
    version: '1.0.0',
    description: 'Full-stack e-commerce platform API',
    baseUrl: `${req.protocol}://${req.get('host')}`,
    endpoints: {
      authentication: {
        base: '/api/auth',
        available: ['POST /signup', 'POST /login', 'GET /profile', 'PUT /profile']
      },
      products: {
        base: '/api/products',
        available: ['GET /', 'GET /:id', 'GET /categories', 'POST /:id/reviews']
      },
      cart: {
        base: '/api/cart',
        available: ['GET /', 'POST /add', 'PUT /update', 'DELETE /remove/:productId', 'DELETE /clear']
      },
      orders: {
        base: '/api/orders',
        available: ['POST /', 'GET /my-orders', 'GET /:id', 'PUT /:id/cancel']
      },
      health: {
        url: '/api/health',
        description: 'Check API health status'
      }
    },
    demoCredentials: {
      user: { email: 'demo@shop.com', password: 'demo1234' },
      admin: { email: 'admin@shop.com', password: 'admin123' }
    },
    status: '🟢 Online',
    timestamp: new Date().toISOString()
  });
});

// ─── 404 Handler ──────────────────────────────────────────────────────────────
app.use('*', (req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found.` });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 Environment: ${process.env.NODE_ENV}`);
});
