const { validationResult } = require('express-validator');
const User = require('../models/User');
const Manufacturer = require('../models/Manufacturer');
const { generateToken } = require('../middleware/auth');

// @desc    Register hospital user
// @route   POST /api/register
// @access  Public
const registerHospital = async (req, res, next) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { email, password, hospitalName } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
    }

    // Create user
    const user = await User.create({
      email,
      password,
      hospitalName,
      role: 'hospital'
    });

    res.status(201).json({
      success: true,
      message: 'Hospital user registered successfully',
      data: {
        id: user._id,
        email: user.email,
        hospitalName: user.hospitalName,
        role: user.role
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Login hospital user
// @route   POST /api/login
// @access  Public
const loginHospital = async (req, res, next) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Account is deactivated. Please contact administrator.'
      });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Generate token
    const token = generateToken(user._id, user.role);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: {
          id: user._id,
          email: user.email,
          hospitalName: user.hospitalName,
          role: user.role
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Register manufacturer
// @route   POST /api/register/manufacturer
// @access  Public
const registerManufacturer = async (req, res, next) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { email, password, name, description, website } = req.body;

    // Check if manufacturer already exists
    const existingManufacturer = await Manufacturer.findOne({ 
      $or: [{ email }, { name }] 
    });
    
    if (existingManufacturer) {
      const field = existingManufacturer.email === email ? 'email' : 'name';
      return res.status(400).json({
        success: false,
        message: `Manufacturer with this ${field} already exists`
      });
    }

    // Create manufacturer
    const manufacturer = await Manufacturer.create({
      email,
      password,
      name,
      description,
      website,
      role: 'manufacturer'
    });

    res.status(201).json({
      success: true,
      message: 'Manufacturer registered successfully',
      data: {
        id: manufacturer._id,
        email: manufacturer.email,
        name: manufacturer.name,
        role: manufacturer.role
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Login manufacturer
// @route   POST /api/login/manufacturer
// @access  Public
const loginManufacturer = async (req, res, next) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { email, password } = req.body;

    // Check if manufacturer exists (can login with email or name)
    const manufacturer = await Manufacturer.findOne({
      $or: [{ email }, { name: email }]
    }).select('+password');

    if (!manufacturer) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Check if manufacturer is active
    if (!manufacturer.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Account is deactivated. Please contact administrator.'
      });
    }

    // Check password
    const isPasswordValid = await manufacturer.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Generate token
    const token = generateToken(manufacturer._id, manufacturer.role);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: {
          id: manufacturer._id,
          email: manufacturer.email,
          name: manufacturer.name,
          role: manufacturer.role
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerHospital,
  loginHospital,
  registerManufacturer,
  loginManufacturer
};