const Device = require('../models/Device');
const Manufacturer = require('../models/Manufacturer');

// @desc    Get all devices
// @route   GET /api/devices
// @access  Private
const getAllDevices = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, riskClass, manufacturerName, search } = req.query;

    // Build query
    let query = { isActive: true };

    if (riskClass) {
      query.riskClass = riskClass;
    }

    if (manufacturerName) {
      query.manufacturerName = { $regex: new RegExp(manufacturerName, 'i') };
    }

    if (search) {
      query.$or = [
        { name: { $regex: new RegExp(search, 'i') } },
        { manufacturerName: { $regex: new RegExp(search, 'i') } }
      ];
    }

    // Execute query with pagination
    const devices = await Device.find(query)
      .populate('manufacturerId', 'name email')
      .sort({ riskPercentage: -1, createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('name manufacturerName category riskClass riskPercentage risks createdAt');

    // Get total count for pagination
    const total = await Device.countDocuments(query);

    res.status(200).json({
      success: true,
      count: devices.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: devices
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get device by ID
// @route   GET /api/devices/:id
// @access  Private
const getDeviceById = async (req, res, next) => {
  try {
    const device = await Device.findById(req.params.id)
      .populate('manufacturerId', 'name email website description');

    if (!device) {
      return res.status(404).json({
        success: false,
        message: 'Device not found'
      });
    }

    res.status(200).json({
      success: true,
      data: device
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get manufacturers list for autocomplete
// @route   GET /api/manufacturers
// @access  Private
const getManufacturers = async (req, res, next) => {
  try {
    const { search } = req.query;
    
    let query = { isActive: true };
    
    if (search) {
      query.name = { $regex: new RegExp(search, 'i') };
    }

    const manufacturers = await Manufacturer.find(query)
      .select('name email')
      .sort({ name: 1 })
      .limit(20);

    res.status(200).json({
      success: true,
      count: manufacturers.length,
      data: manufacturers
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllDevices,
  getDeviceById,
  getManufacturers
};