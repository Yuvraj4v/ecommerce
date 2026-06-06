const express = require('express');
const cartRouter = express.Router();
const orderRouter = express.Router();
const { getCart, addToCart, updateCartItem, removeFromCart, clearCart } = require('../controllers/cartController');
const { placeOrder, getMyOrders, getOrder, getAllOrders, updateOrderStatus, cancelOrder } = require('../controllers/orderController');
const { protect, adminOnly } = require('../middleware/auth');

// Cart routes (all protected)
cartRouter.get('/', protect, getCart);                         // GET    /api/cart
cartRouter.post('/add', protect, addToCart);                   // POST   /api/cart/add
cartRouter.put('/update', protect, updateCartItem);            // PUT    /api/cart/update
cartRouter.delete('/clear', protect, clearCart);               // DELETE /api/cart/clear
cartRouter.delete('/remove/:productId', protect, removeFromCart); // DELETE /api/cart/remove/:productId

// Order routes (all protected)
orderRouter.post('/', protect, placeOrder);                    // POST   /api/orders
orderRouter.get('/my-orders', protect, getMyOrders);           // GET    /api/orders/my-orders
orderRouter.get('/', protect, adminOnly, getAllOrders);         // GET    /api/orders (admin)
orderRouter.get('/:id', protect, getOrder);                    // GET    /api/orders/:id
orderRouter.put('/:id/status', protect, adminOnly, updateOrderStatus); // PUT /api/orders/:id/status (admin)
orderRouter.put('/:id/cancel', protect, cancelOrder);          // PUT    /api/orders/:id/cancel

module.exports = { cartRouter, orderRouter };
