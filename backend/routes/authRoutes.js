const express = require('express');
const router = express.Router();
const { signup, login, getProfile, updateProfile, changePassword } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

// Public routes
router.post('/signup', signup);     // POST /api/auth/signup
router.post('/login', login);       // POST /api/auth/login

// Protected routes (require JWT)
router.get('/profile', protect, getProfile);          // GET  /api/auth/profile
router.put('/profile', protect, updateProfile);        // PUT  /api/auth/profile
router.put('/change-password', protect, changePassword); // PUT  /api/auth/change-password

module.exports = router;
