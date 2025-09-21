const express = require('express');
const Patient = require('../models/patient');
const Record = require('../models/record');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Get all patients (Doctor only)
router.get('/', auth, authorize('doctor'), async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';

    let query = { role: 'patient' };
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } }
      ];
    }

    const patients = await Patient.find(query)
      .select('-password')
      .sort({ created_at: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Patient.countDocuments(query);

    res.json({
      patients,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get patient by ID (Doctor or own patient)
router.get('/:id', auth, async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id).select('-password');
    
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    // Check if user is doctor or accessing own profile
    if (req.user.role !== 'doctor' && req.user._id.toString() !== req.params.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Get patient's record count if doctor is requesting
    let recordCount = 0;
    if (req.user.role === 'doctor') {
      recordCount = await Record.countDocuments({ patient_id: req.params.id });
    }

    res.json({ 
      patient,
      recordCount: req.user.role === 'doctor' ? recordCount : undefined
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new patient (Doctor only)
router.post('/', auth, authorize('doctor'), async (req, res) => {
  try {
    const patient = new Patient(req.body);
    await patient.save();
    res.status(201).json({ 
      message: 'Patient created successfully',
      patient 
    });
  } catch (error) {
    if (error.code === 11000) {
      res.status(400).json({ message: 'Email already exists' });
    } else if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      res.status(400).json({ message: errors.join(', ') });
    } else {
      res.status(400).json({ message: error.message });
    }
  }
});

// Update patient (Doctor or own patient)
router.put('/:id', auth, async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    // Check if user is doctor or updating own profile
    if (req.user.role !== 'doctor' && req.user._id.toString() !== req.params.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Don't allow patients to change their role
    if (req.user.role === 'patient' && req.body.role) {
      delete req.body.role;
    }

    // Don't allow password updates through this route
    if (req.body.password) {
      delete req.body.password;
    }

    const updatedPatient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).select('-password');

    res.json({ 
      message: 'Patient updated successfully',
      patient: updatedPatient 
    });
  } catch (error) {
    if (error.code === 11000) {
      res.status(400).json({ message: 'Email already exists' });
    } else if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      res.status(400).json({ message: errors.join(', ') });
    } else {
      res.status(400).json({ message: error.message });
    }
  }
});

// Delete patient (Doctor only)
router.delete('/:id', auth, authorize('doctor'), async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    // Check if patient has any records
    const recordCount = await Record.countDocuments({ patient_id: req.params.id });
    
    if (recordCount > 0) {
      return res.status(400).json({ 
        message: `Cannot delete patient with ${recordCount} existing records. Please archive or transfer records first.` 
      });
    }

    await Patient.findByIdAndDelete(req.params.id);
    res.json({ message: 'Patient deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get patient statistics (Doctor only)
router.get('/stats/overview', auth, authorize('doctor'), async (req, res) => {
  try {
    const totalPatients = await Patient.countDocuments({ role: 'patient' });
    const totalDoctors = await Patient.countDocuments({ role: 'doctor' });
    
    // Patients registered in last 30 days
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const recentPatients = await Patient.countDocuments({ 
      role: 'patient',
      created_at: { $gte: thirtyDaysAgo } 
    });

    // Age distribution
    const ageGroups = await Patient.aggregate([
      { $match: { role: 'patient' } },
      {
        $addFields: {
          age: {
            $floor: {
              $divide: [
                { $subtract: [new Date(), '$date_of_birth'] },
                365.25 * 24 * 60 * 60 * 1000
              ]
            }
          }
        }
      },
      {
        $bucket: {
          groupBy: '$age',
          boundaries: [0, 18, 35, 50, 65, 100],
          default: 'Unknown',
          output: { count: { $sum: 1 } }
        }
      }
    ]);

    res.json({
      totalPatients,
      totalDoctors,
      recentPatients,
      ageGroups
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;