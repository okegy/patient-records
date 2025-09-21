const mongoose = require('mongoose');

const recordSchema = new mongoose.Schema({
  patient_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  doctor_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  diagnosis: {
    type: String,
    required: true,
    trim: true
  },
  treatment: {
    type: String,
    required: true,
    trim: true
  },
  notes: {
    type: String,
    trim: true
  },
  record_date: {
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
      required: true
    },
    dosage: {
      type: String,
      required: true
    },
    frequency: {
      type: String,
      required: true
    },
    duration: String,
    instructions: String
  }],
  vital_signs: {
    blood_pressure: {
      systolic: Number,
      diastolic: Number
    },
    heart_rate: Number,
    temperature: Number,
    weight: Number,
    height: Number,
    bmi: Number,
    oxygen_saturation: Number
  },
  symptoms: [String],
  allergies: [String],
  follow_up_date: Date,
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

// Calculate BMI if height and weight are provided
recordSchema.pre('save', function(next) {
  if (this.vital_signs && this.vital_signs.height && this.vital_signs.weight) {
    const heightInMeters = this.vital_signs.height * 0.0254; // convert inches to meters
    const weightInKg = this.vital_signs.weight * 0.453592; // convert pounds to kg
    this.vital_signs.bmi = Math.round((weightInKg / (heightInMeters * heightInMeters)) * 10) / 10;
  }
  next();
});

// Populate patient and doctor info when querying
recordSchema.pre(/^find/, function(next) {
  this.populate('patient_id', 'name email phone date_of_birth')
       .populate('doctor_id', 'name email');
  next();
});

// Index for better query performance
recordSchema.index({ patient_id: 1, record_date: -1 });
recordSchema.index({ doctor_id: 1, record_date: -1 });
recordSchema.index({ status: 1 });

module.exports = mongoose.model('Record', recordSchema);