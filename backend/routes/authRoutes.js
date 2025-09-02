const express = require('express');
const rateLimit = require('express-rate-limit');
const {
  registerHospital,
  loginHospital,
  registerManufacturer,
  loginManufacturer
} = require('../controllers/authController');
const {
  validateHospitalRegistration,
  validateHospitalLogin,
  validateManufacturerRegistration,
  validateManufacturerLogin
} = require('../middleware/validation');

const router = express.Router();

// Rate limiting for auth routes
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  message: {
    success: false,
    message: 'Too many authentication attempts, please try again later'
  },
  standardHeaders: true,
  legacyHeaders: false
});

// Hospital user routes
router.post('/register', authLimiter, validateHospitalRegistration, registerHospital);
router.post('/login', authLimiter, validateHospitalLogin, loginHospital);

// Manufacturer routes
router.post('/register/manufacturer', authLimiter, validateManufacturerRegistration, registerManufacturer);
router.post('/login/manufacturer', authLimiter, validateManufacturerLogin, loginManufacturer);

module.exports = router;