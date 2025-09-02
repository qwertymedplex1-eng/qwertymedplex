const mongoose = require('mongoose');

const failureReportSchema = new mongoose.Schema({
  deviceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Device',
    required: [true, 'Device ID is required']
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required']
  },
  description: {
    type: String,
    required: [true, 'Failure description is required'],
    minlength: [10, 'Description must be at least 10 characters'],
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  severity: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    required: [true, 'Severity level is required']
  },
  category: {
    type: String,
    enum: ['Mechanical', 'Electrical', 'Software', 'User Error', 'Manufacturing Defect', 'Other'],
    default: 'Other'
  },
  incidentDate: {
    type: Date,
    required: [true, 'Incident date is required'],
    validate: {
      validator: function(date) {
        return date <= new Date();
      },
      message: 'Incident date cannot be in the future'
    }
  },
  location: {
    type: String,
    maxlength: [200, 'Location cannot exceed 200 characters']
  },
  patientImpact: {
    type: String,
    enum: ['None', 'Minor', 'Moderate', 'Severe'],
    default: 'None'
  },
  actionsTaken: {
    type: String,
    maxlength: [1000, 'Actions taken cannot exceed 1000 characters']
  },
  status: {
    type: String,
    enum: ['Reported', 'Under Investigation', 'Resolved', 'Closed'],
    default: 'Reported'
  },
  manufacturerNotified: {
    type: Boolean,
    default: false
  },
  followUpRequired: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for efficient queries
failureReportSchema.index({ deviceId: 1, createdAt: -1 });
failureReportSchema.index({ userId: 1, createdAt: -1 });
failureReportSchema.index({ severity: 1 });
failureReportSchema.index({ status: 1 });

module.exports = mongoose.model('FailureReport', failureReportSchema);