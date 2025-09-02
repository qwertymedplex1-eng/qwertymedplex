const Device = require('../models/Device');
const FailureReport = require('../models/FailureReport');
const Feedback = require('../models/Feedback');

// @desc    Get manufacturer's devices
// @route   GET /api/manufacturer/devices
// @access  Private (Manufacturer only)
const getManufacturerDevices = async (req, res, next) => {
  try {
    const devices = await Device.find({ manufacturerId: req.user._id })
      .sort({ createdAt: -1 })
      .select('name category model riskClass riskPercentage risks isActive createdAt');

    // Calculate summary statistics
    const totalDevices = devices.length;
    const activeDevices = devices.filter(d => d.isActive).length;
    const highRiskDevices = devices.filter(d => d.riskClass === 'High').length;
    const averageRisk = devices.length > 0 
      ? devices.reduce((sum, d) => sum + d.riskPercentage, 0) / devices.length 
      : 0;

    res.status(200).json({
      success: true,
      data: {
        devices,
        summary: {
          totalDevices,
          activeDevices,
          highRiskDevices,
          averageRisk: Math.round(averageRisk * 100) / 100
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get manufacturer dashboard data
// @route   GET /api/manufacturer/dashboard
// @access  Private (Manufacturer only)
const getDashboardData = async (req, res, next) => {
  try {
    // Get devices
    const devices = await Device.find({ manufacturerId: req.user._id });
    
    // Get failure reports for manufacturer's devices
    const deviceIds = devices.map(d => d._id);
    const failureReports = await FailureReport.find({ deviceId: { $in: deviceIds } })
      .populate('deviceId', 'name')
      .populate('userId', 'hospitalName')
      .sort({ createdAt: -1 })
      .limit(10);

    // Get feedback for manufacturer's devices
    const feedback = await Feedback.find({ deviceId: { $in: deviceIds } })
      .populate('deviceId', 'name')
      .populate('userId', 'hospitalName')
      .sort({ createdAt: -1 })
      .limit(10);

    // Calculate metrics
    const totalDevices = devices.length;
    const totalAlerts = failureReports.length;
    const averageRisk = devices.length > 0 
      ? devices.reduce((sum, d) => sum + d.riskPercentage, 0) / devices.length 
      : 0;

    // Risk distribution
    const riskDistribution = {
      Low: devices.filter(d => d.riskClass === 'Low').length,
      Medium: devices.filter(d => d.riskClass === 'Medium').length,
      High: devices.filter(d => d.riskClass === 'High').length
    };

    // Failure reasons breakdown
    const failureReasons = {};
    failureReports.forEach(report => {
      const category = report.category || 'Other';
      failureReasons[category] = (failureReasons[category] || 0) + 1;
    });

    // Recent events (combining failure reports and feedback)
    const recentEvents = [
      ...failureReports.slice(0, 5).map(report => ({
        _id: report._id,
        Event_ID: `FR-${report._id.toString().slice(-6)}`,
        Date: report.createdAt.toISOString().split('T')[0],
        Country: 'Unknown', // Could be enhanced with user location
        Reason: `${report.category}: ${report.description.substring(0, 50)}...`,
        Action_Summary: report.actionsTaken || 'Under investigation',
        manufacturer_name: req.user.name,
        device_name: report.deviceId?.name || 'Unknown Device',
        type: 'failure'
      })),
      ...feedback.slice(0, 5).map(fb => ({
        _id: fb._id,
        Event_ID: `FB-${fb._id.toString().slice(-6)}`,
        Date: fb.createdAt.toISOString().split('T')[0],
        Country: 'Unknown',
        Reason: `Feedback: ${fb.feedbackText.substring(0, 50)}...`,
        Action_Summary: fb.manufacturerResponse || 'Pending review',
        manufacturer_name: req.user.name,
        device_name: fb.deviceId?.name || 'Unknown Device',
        type: 'feedback'
      }))
    ].sort((a, b) => new Date(b.Date) - new Date(a.Date)).slice(0, 10);

    res.status(200).json({
      success: true,
      data: {
        overview: {
          totalDevices,
          totalAlerts,
          averageRisk: Math.round(averageRisk * 100) / 100
        },
        riskDistribution,
        failureReasons,
        recentEvents,
        devices: devices.slice(0, 5), // Top 5 devices
        failureReports: failureReports.slice(0, 5),
        feedback: feedback.slice(0, 5)
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getManufacturerDevices,
  getDashboardData
};