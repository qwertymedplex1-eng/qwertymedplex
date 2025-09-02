const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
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
  feedbackText: {
    type: String,
    required: [true, 'Feedback text is required'],
    minlength: [5, 'Feedback must be at least 5 characters'],
    maxlength: [2000, 'Feedback cannot exceed 2000 characters']
  },
  rating: {
    type: Number,
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot exceed 5'],
    required: [true, 'Rating is required']
  },
  category: {
    type: String,
    enum: ['Usability', 'Reliability', 'Safety', 'Performance', 'Documentation', 'Support', 'General'],
    default: 'General'
  },
  isAnonymous: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['Pending', 'Reviewed', 'Acknowledged', 'Implemented'],
    default: 'Pending'
  },
  manufacturerResponse: {
    type: String,
    maxlength: [1000, 'Manufacturer response cannot exceed 1000 characters']
  },
  responseDate: {
    type: Date
  },
  helpful: {
    type: Number,
    default: 0,
    min: 0
  }
}, {
  timestamps: true
});

// Index for efficient queries
feedbackSchema.index({ deviceId: 1, createdAt: -1 });
feedbackSchema.index({ userId: 1, createdAt: -1 });
feedbackSchema.index({ rating: 1 });
feedbackSchema.index({ status: 1 });

module.exports = mongoose.model('Feedback', feedbackSchema);