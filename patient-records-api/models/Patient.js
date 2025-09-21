const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required']
  },
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Doctor ID is required']
  },
  diagnosis: {
    type: String,
    required: [true, 'Diagnosis is required'],
    trim: true
  },
  treatment: {
    type: String,
    required: [true, 'Treatment is required'],
    trim: true
  },
  notes: {
    type: String,
    trim: true
  },
  recordDate: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['active', 'completed', 'cancelled'],
    default: 'active'
  },
  medications: [{
    name: {
      type: String,
      required: true,
      trim: true
    },
    dosage: {
      type: String,
      required: true,
      trim: true
    },
    frequency: {
      type: String,
      required: true,
      trim: true
    },
    duration: {
      type: String,
      trim: true
    },
    instructions: {
      type: String,
      trim: true
    }
  }],
  vitalSigns: {
    bloodPressure: {
      systolic: {
        type: Number,
        min: [0, 'Systolic pressure cannot be negative']
      },
      diastolic: {
        type: Number,
        min: [0, 'Diastolic pressure cannot be negative']
      }
    },
    heartRate: {
      type: Number,
      min: [0, 'Heart rate cannot be negative']
    },
    temperature: {
      type: Number,
      min: [0, 'Temperature cannot be negative']
    },
    weight: {
      type: Number,
      min: [0, 'Weight cannot be negative']
    },
    height: {
      type: Number,
      min: [0, 'Height cannot be negative']
    },
    bmi: {
      type: Number,
      min: [0, 'BMI cannot be negative']
    },
    oxygenSaturation: {
      type: Number,
      min: [0, 'Oxygen saturation cannot be negative'],
      max: [100, 'Oxygen saturation cannot exceed 100']
    }
  },
  symptoms: [{
    type: String,
    trim: true
  }],
  allergies: [{
    type: String,
    trim: true
  }],
  followUpDate: {
    type: Date
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  attachments: [{
    filename: {
      type: String,
      required: true
    },
    originalName: {
      type: String,
      required: true
    },
    mimeType: {
      type: String,
      required: true
    },
    size: {
      type: Number,
      required: true
    },
    url: {
      type: String,
      required: true
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Index for better query performance
patientSchema.index({ userId: 1, recordDate: -1 });
patientSchema.index({ doctorId: 1, recordDate: -1 });
patientSchema.index({ status: 1, priority: 1 });

// Virtual for formatted date
patientSchema.virtual('formattedDate').get(function() {
  return this.recordDate.toLocaleDateString();
});

// Ensure virtual fields are serialized
patientSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Patient', patientSchema);
