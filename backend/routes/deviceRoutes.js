const express = require('express');
const {
  getAllDevices,
  getDeviceById,
  getManufacturers
} = require('../controllers/deviceController');
const { protect } = require('../middleware/auth');
const { validateObjectIdParam } = require('../middleware/validation');

const router = express.Router();

// All routes require authentication
router.use(protect);

// Device routes
router.get('/', getAllDevices);
router.get('/manufacturers', getManufacturers);
router.get('/:id', validateObjectIdParam, getDeviceById);

module.exports = router;