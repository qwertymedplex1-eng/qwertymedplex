const express = require('express');
const {
  getManufacturerDevices,
  getDashboardData
} = require('../controllers/manufacturerController');
const { protect, requireManufacturer } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication and manufacturer role
router.use(protect);
router.use(requireManufacturer);

// Manufacturer routes
router.get('/devices', getManufacturerDevices);
router.get('/dashboard', getDashboardData);

module.exports = router;