const { validationResult } = require('express-validator');
const Device = require('../models/Device');
const Manufacturer = require('../models/Manufacturer');
const FailureReport = require('../models/FailureReport');
const Feedback = require('../models/Feedback');

// @desc    Check device risk
// @route   POST /api/risk/check
// @access  Private (Hospital users only)
const checkDeviceRisk = async (req, res, next) => {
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

    const { manufacturerName, deviceName } = req.body;

    // Find manufacturer
    const manufacturer = await Manufacturer.findOne({ 
      name: { $regex: new RegExp(manufacturerName, 'i') }
    });

    if (!manufacturer) {
      return res.status(404).json({
        success: false,
        message: 'Manufacturer not found'
      });
    }

    // Find device
    let device = await Device.findOne({
      manufacturerId: manufacturer._id,
      name: { $regex: new RegExp(deviceName, 'i') }
    });

    // If device doesn't exist, create it with minimal risk data
    if (!device) {
      device = await Device.create({
        name: deviceName,
        manufacturerId: manufacturer._id,
        manufacturerName: manufacturer.name,
        risks: [] // Start with no risks
      });
    }

    // Calculate risk metrics
    const riskData = device.calculateRisk();
    
    // Get risk breakdown by reason
    const riskBreakdown = {};
    device.risks.forEach(risk => {
      const reason = risk.reason || 'Unknown';
      if (!riskBreakdown[reason]) {
        riskBreakdown[reason] = { count: 0, severity: { Low: 0, Medium: 0, High: 0 } };
      }
      riskBreakdown[reason].count++;
      riskBreakdown[reason].severity[risk.severity]++;
    });

    // Get alternative devices with lower risk
    const alternatives = await Device.find({
      manufacturerId: { $ne: manufacturer._id },
      riskPercentage: { $lt: device.riskPercentage },
      isActive: true
    })
    .populate('manufacturerId', 'name')
    .sort({ riskPercentage: 1 })
    .limit(5)
    .select('name manufacturerName riskClass riskPercentage');

    // Get similar devices from same manufacturer
    const similarDevices = await Device.find({
      manufacturerId: manufacturer._id,
      _id: { $ne: device._id },
      isActive: true
    })
    .sort({ riskPercentage: 1 })
    .limit(3)
    .select('name riskClass riskPercentage');

    res.status(200).json({
      success: true,
      data: {
        device: {
          id: device._id,
          name: device.name,
          manufacturerName: device.manufacturerName,
          riskClass: riskData.riskClass,
          riskPercentage: riskData.riskPercentage,
          totalRisks: device.risks.length
        },
        riskBreakdown,
        probabilities: {
          Low: riskData.riskClass === 'Low' ? 70 : riskData.riskClass === 'Medium' ? 20 : 10,
          Medium: riskData.riskClass === 'Medium' ? 60 : riskData.riskClass === 'Low' ? 25 : 30,
          High: riskData.riskClass === 'High' ? 70 : riskData.riskClass === 'Medium' ? 20 : 5
        },
        alternatives: alternatives.map(alt => ({
          id: alt._id,
          name: alt.name,
          manufacturerName: alt.manufacturerName,
          riskClass: alt.riskClass,
          riskPercentage: alt.riskPercentage
        })),
        similarDevices: similarDevices.map(sim => ({
          id: sim._id,
          name: sim.name,
          riskClass: sim.riskClass,
          riskPercentage: sim.riskPercentage
        }))
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Report device failure
// @route   POST /api/report_failure
// @access  Private (Hospital users only)
const reportFailure = async (req, res, next) => {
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

    const { deviceId, description, severity, category, incidentDate, location, patientImpact, actionsTaken } = req.body;

    // Check if device exists
    const device = await Device.findById(deviceId);
    if (!device) {
      return res.status(404).json({
        success: false,
        message: 'Device not found'
      });
    }

    // Create failure report
    const failureReport = await FailureReport.create({
      deviceId,
      userId: req.user._id,
      description,
      severity,
      category,
      incidentDate: new Date(incidentDate),
      location,
      patientImpact,
      actionsTaken
    });

    // Add risk to device
    device.risks.push({
      reason: `${category}: ${description.substring(0, 100)}`,
      severity,
      description,
      date: new Date(incidentDate),
      actionSummary: actionsTaken
    });

    await device.save();

    res.status(201).json({
      success: true,
      message: 'Failure report submitted successfully',
      data: {
        reportId: failureReport._id,
        deviceId: device._id,
        updatedRiskClass: device.riskClass,
        updatedRiskPercentage: device.riskPercentage
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Submit continuous learning feedback
// @route   POST /api/continuous_learning
// @access  Private (Hospital users only)
const submitFeedback = async (req, res, next) => {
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

    const { deviceId, feedbackText, rating, category, isAnonymous } = req.body;

    // Check if device exists
    const device = await Device.findById(deviceId);
    if (!device) {
      return res.status(404).json({
        success: false,
        message: 'Device not found'
      });
    }

    // Create feedback
    const feedback = await Feedback.create({
      deviceId,
      userId: req.user._id,
      feedbackText,
      rating,
      category,
      isAnonymous: isAnonymous || false
    });

    res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully',
      data: {
        feedbackId: feedback._id,
        deviceId: device._id
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  checkDeviceRisk,
  reportFailure,
  submitFeedback
};