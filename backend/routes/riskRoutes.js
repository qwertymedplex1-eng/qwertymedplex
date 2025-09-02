const express = require('express');
const {
  checkDeviceRisk,
  reportFailure,
  submitFeedback
} = require('../controllers/riskController');
const { protect, requireHospital } = require('../middleware/auth');
const {
  validateRiskCheck,
  validateFailureReport,
  validateFeedback
} = require('../middleware/validation');

const router = express.Router();

// All routes require authentication and hospital role
router.use(protect);
router.use(requireHospital);

// Risk assessment routes
router.post('/check', validateRiskCheck, checkDeviceRisk);
router.post('/report_failure', validateFailureReport, reportFailure);
router.post('/continuous_learning', validateFeedback, submitFeedback);

module.exports = router;