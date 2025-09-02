const User = require('../models/User');
const Manufacturer = require('../models/Manufacturer');

// @desc    Get all hospital users
// @route   GET /api/admin/users
// @access  Private (Super admin only)
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({ role: 'hospital' })
      .select('-password')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all manufacturers
// @route   GET /api/admin/manufacturers
// @access  Private (Super admin only)
const getAllManufacturers = async (req, res, next) => {
  try {
    const manufacturers = await Manufacturer.find()
      .select('-password')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: manufacturers.length,
      data: manufacturers
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Activate/Deactivate user
// @route   POST /api/admin/activate_user
// @access  Private (Super admin only)
const toggleUserActivation = async (req, res, next) => {
  try {
    const { email, isActive } = req.body;

    if (!email || typeof isActive !== 'boolean') {
      return res.status(400).json({
        success: false,
        message: 'Email and isActive status are required'
      });
    }

    const user = await User.findOneAndUpdate(
      { email },
      { isActive },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      message: `User ${isActive ? 'activated' : 'deactivated'} successfully`,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Activate/Deactivate manufacturer
// @route   POST /api/admin/activate_manufacturer
// @access  Private (Super admin only)
const toggleManufacturerActivation = async (req, res, next) => {
  try {
    const { email, isActive } = req.body;

    if (!email || typeof isActive !== 'boolean') {
      return res.status(400).json({
        success: false,
        message: 'Email and isActive status are required'
      });
    }

    const manufacturer = await Manufacturer.findOneAndUpdate(
      { email },
      { isActive },
      { new: true, runValidators: true }
    ).select('-password');

    if (!manufacturer) {
      return res.status(404).json({
        success: false,
        message: 'Manufacturer not found'
      });
    }

    res.status(200).json({
      success: true,
      message: `Manufacturer ${isActive ? 'activated' : 'deactivated'} successfully`,
      data: manufacturer
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete user
// @route   DELETE /api/admin/delete_user/:email
// @access  Private (Super admin only)
const deleteUser = async (req, res, next) => {
  try {
    const { email } = req.params;

    const user = await User.findOneAndDelete({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'User deleted successfully',
      data: { email }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete manufacturer
// @route   DELETE /api/admin/delete_manufacturer/:email
// @access  Private (Super admin only)
const deleteManufacturer = async (req, res, next) => {
  try {
    const { email } = req.params;

    const manufacturer = await Manufacturer.findOneAndDelete({ email });

    if (!manufacturer) {
      return res.status(404).json({
        success: false,
        message: 'Manufacturer not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Manufacturer deleted successfully',
      data: { email }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsers,
  getAllManufacturers,
  toggleUserActivation,
  toggleManufacturerActivation,
  deleteUser,
  deleteManufacturer
};