const express = require('express');
const router = express.Router();
const {
  getProducts, getProduct, createProduct, updateProduct, deleteProduct, addReview, getCategories
} = require('../controllers/productController');
const { protect, adminOnly } = require('../middleware/auth');

// Public routes
router.get('/', getProducts);                   // GET  /api/products?search=&category=&minPrice=&maxPrice=&sort=&page=&limit=
router.get('/categories', getCategories);        // GET  /api/products/categories
router.get('/:id', getProduct);                 // GET  /api/products/:id

// Protected routes
router.post('/:id/reviews', protect, addReview); // POST /api/products/:id/reviews

// Admin-only routes
router.post('/', protect, adminOnly, createProduct);          // POST   /api/products
router.put('/:id', protect, adminOnly, updateProduct);        // PUT    /api/products/:id
router.delete('/:id', protect, adminOnly, deleteProduct);     // DELETE /api/products/:id

module.exports = router;
