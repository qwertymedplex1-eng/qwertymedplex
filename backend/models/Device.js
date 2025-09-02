const mongoose = require('mongoose');

const riskSchema = new mongoose.Schema({
  reason: {
    type: String,
    required: true,
    trim: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  severity: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  description: {
    type: String,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  country: {
    type: String,
    default: 'Unknown'
  },
  actionSummary: {
    type: String,
    maxlength: [500, 'Action summary cannot exceed 500 characters']
  }
}, {
  _id: true
});

const deviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Device name is required'],
    trim: true,
    minlength: [2, 'Device name must be at least 2 characters']
  },
  manufacturerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Manufacturer',
    required: [true, 'Manufacturer ID is required']
  },
  manufacturerName: {
    type: String,
    required: [true, 'Manufacturer name is required']
  },
  category: {
    type: String,
    enum: ['Diagnostic', 'Therapeutic', 'Monitoring', 'Surgical', 'Life Support', 'Other'],
    default: 'Other'
  },
  model: {
    type: String,
    trim: true
  },
  description: {
    type: String,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  risks: [riskSchema],
  isActive: {
    type: Boolean,
    default: true
  },
  riskClass: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Low'
  },
  riskPercentage: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  }
}, {
  timestamps: true
});

// Calculate risk class and percentage based on risks array
deviceSchema.methods.calculateRisk = function() {
  const riskCount = this.risks.length;
  const highRisks = this.risks.filter(r => r.severity === 'High').length;
  const mediumRisks = this.risks.filter(r => r.severity === 'Medium').length;
  
  // Risk classification logic
  if (riskCount === 0) {
    this.riskClass = 'Low';
    this.riskPercentage = 0;
  } else if (riskCount > 5 || highRisks > 2) {
    this.riskClass = 'High';
    this.riskPercentage = Math.min(70 + (riskCount * 5), 95);
  } else if (riskCount > 2 || highRisks > 0 || mediumRisks > 1) {
    this.riskClass = 'Medium';
    this.riskPercentage = 25 + (riskCount * 8) + (highRisks * 15);
  } else {
    this.riskClass = 'Low';
    this.riskPercentage = Math.max(5, riskCount * 10);
  }
  
  return {
    riskClass: this.riskClass,
    riskPercentage: this.riskPercentage
  };
};

// Pre-save middleware to calculate risk
deviceSchema.pre('save', function(next) {
  this.calculateRisk();
  next();
});

// Index for efficient queries
deviceSchema.index({ manufacturerId: 1, name: 1 });
deviceSchema.index({ manufacturerName: 1 });
deviceSchema.index({ riskClass: 1 });

module.exports = mongoose.model('Device', deviceSchema);