const router = require('express').Router();
const { register, login, getProfile, updateProfile, forgotPassword, verifyOTP, getAllUsers, verifyEmail } = require('../controllers/auth.controller');
const { auth, roleGuard } = require('../middleware/auth');
const { authLimiter } = require('../middleware/errorHandler');

router.post('/register', authLimiter, register);
router.post('/verify-email', authLimiter, verifyEmail);
router.post('/login', authLimiter, login);
router.post('/forgot-password', authLimiter, forgotPassword);
router.post('/verify-otp', authLimiter, verifyOTP);
router.get('/profile', auth, getProfile);
router.put('/profile', auth, updateProfile);
router.get('/users', auth, roleGuard('admin', 'superadmin'), getAllUsers);

module.exports = router;
