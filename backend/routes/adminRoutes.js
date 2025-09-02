const express = require('express');
const {
  getAllUsers,
  getAllManufacturers,
  toggleUserActivation,
  toggleManufacturerActivation,
  deleteUser,
  deleteManufacturer
} = require('../controllers/adminController');
const { protect, requireSuperAdmin } = require('../middleware/auth');
const {
  validateUserActivation,
  validateEmailParam
} = require('../middleware/validation');

const router = express.Router();

// All routes require authentication and super admin role
router.use(protect);
router.use(requireSuperAdmin);

// User management routes
router.get('/users', getAllUsers);
router.get('/manufacturers', getAllManufacturers);

// User activation routes
router.post('/activate_user', validateUserActivation, toggleUserActivation);
router.post('/activate_manufacturer', validateUserActivation, toggleManufacturerActivation);

// User deletion routes
router.delete('/delete_user/:email', validateEmailParam, deleteUser);
router.delete('/delete_manufacturer/:email', validateEmailParam, deleteManufacturer);

module.exports = router;