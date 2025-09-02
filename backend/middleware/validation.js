const { body, param } = require('express-validator');

// Hospital user registration validation
const validateHospitalRegistration = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  body('hospitalName')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Hospital name must be between 2 and 100 characters')
];

// Hospital user login validation
const validateHospitalLogin = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

// Manufacturer registration validation
const validateManufacturerRegistration = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Manufacturer name must be between 2 and 100 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters'),
  body('website')
    .optional()
    .isURL()
    .withMessage('Please provide a valid website URL')
];

// Manufacturer login validation
const validateManufacturerLogin = [
  body('email')
    .notEmpty()
    .withMessage('Email or manufacturer name is required'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

// Risk check validation
const validateRiskCheck = [
  body('manufacturerName')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Manufacturer name must be between 2 and 100 characters'),
  body('deviceName')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Device name must be between 2 and 100 characters')
];

// Failure report validation
const validateFailureReport = [
  body('deviceId')
    .isMongoId()
    .withMessage('Valid device ID is required'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage('Description must be between 10 and 2000 characters'),
  body('severity')
    .isIn(['Low', 'Medium', 'High', 'Critical'])
    .withMessage('Severity must be Low, Medium, High, or Critical'),
  body('category')
    .optional()
    .isIn(['Mechanical', 'Electrical', 'Software', 'User Error', 'Manufacturing Defect', 'Other'])
    .withMessage('Invalid category'),
  body('incidentDate')
    .isISO8601()
    .toDate()
    .withMessage('Valid incident date is required'),
  body('location')
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage('Location cannot exceed 200 characters'),
  body('patientImpact')
    .optional()
    .isIn(['None', 'Minor', 'Moderate', 'Severe'])
    .withMessage('Invalid patient impact level'),
  body('actionsTaken')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Actions taken cannot exceed 1000 characters')
];

// Feedback validation
const validateFeedback = [
  body('deviceId')
    .isMongoId()
    .withMessage('Valid device ID is required'),
  body('feedbackText')
    .trim()
    .isLength({ min: 5, max: 2000 })
    .withMessage('Feedback must be between 5 and 2000 characters'),
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5'),
  body('category')
    .optional()
    .isIn(['Usability', 'Reliability', 'Safety', 'Performance', 'Documentation', 'Support', 'General'])
    .withMessage('Invalid feedback category'),
  body('isAnonymous')
    .optional()
    .isBoolean()
    .withMessage('isAnonymous must be a boolean value')
];

// Admin user activation validation
const validateUserActivation = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('isActive')
    .isBoolean()
    .withMessage('isActive must be a boolean value')
];

// Email parameter validation
const validateEmailParam = [
  param('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email')
];

// MongoDB ObjectId parameter validation
const validateObjectIdParam = [
  param('id')
    .isMongoId()
    .withMessage('Please provide a valid ID')
];

module.exports = {
  validateHospitalRegistration,
  validateHospitalLogin,
  validateManufacturerRegistration,
  validateManufacturerLogin,
  validateRiskCheck,
  validateFailureReport,
  validateFeedback,
  validateUserActivation,
  validateEmailParam,
  validateObjectIdParam
};