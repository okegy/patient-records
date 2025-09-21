const Patient = require('../models/Patient');
const User = require('../models/User');

// @desc    Get all patients (for doctors) or user's own records (for patients)
// @route   GET /api/patients
// @access  Private
const getPatients = async (req, res) => {
  try {
    let query = {};

    if (req.user.role === 'patient') {
      // Patients can only see their own records
      query.userId = req.user._id;
    } else if (req.user.role === 'doctor') {
      // Doctors can see all patients, but we can add filters
      const { status, priority, search } = req.query;

      if (status) query.status = status;
      if (priority) query.priority = priority;
      if (search) {
        // Search in diagnosis, treatment, or patient name
        const users = await User.find({
          name: { $regex: search, $options: 'i' }
        });
        const userIds = users.map(user => user._id);
        query.userId = { $in: userIds };
      }
    }

    const patients = await Patient.find(query)
      .populate('userId', 'name email phone')
      .populate('doctorId', 'name email')
      .populate('createdBy', 'name')
      .sort({ recordDate: -1 });

    res.json({
      success: true,
      count: patients.length,
      data: {
        patients
      }
    });
  } catch (error) {
    console.error('Get patients error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error getting patients',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// @desc    Get single patient record
// @route   GET /api/patients/:id
// @access  Private
const getPatient = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id)
      .populate('userId', 'name email phone dateOfBirth gender address emergencyContact')
      .populate('doctorId', 'name email phone')
      .populate('createdBy', 'name')
      .populate('updatedBy', 'name');

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient record not found'
      });
    }

    // Check if user can access this record
    if (req.user.role === 'patient' && patient.userId._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You can only view your own records.'
      });
    }

    res.json({
      success: true,
      data: {
        patient
      }
    });
  } catch (error) {
    console.error('Get patient error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error getting patient',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// @desc    Create new patient record
// @route   POST /api/patients
// @access  Private (Doctors only)
const createPatient = async (req, res) => {
  try {
    const {
      userId,
      diagnosis,
      treatment,
      notes,
      medications,
      vitalSigns,
      symptoms,
      allergies,
      followUpDate,
      priority,
      status
    } = req.body;

    // Check if user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Patient user not found'
      });
    }

    const patient = new Patient({
      userId,
      doctorId: req.user._id,
      diagnosis,
      treatment,
      notes,
      medications: medications || [],
      vitalSigns: vitalSigns || {},
      symptoms: symptoms || [],
      allergies: allergies || [],
      followUpDate,
      priority: priority || 'medium',
      status: status || 'active',
      createdBy: req.user._id
    });

    await patient.save();

    // Populate the created record
    await patient.populate('userId', 'name email phone');
    await patient.populate('doctorId', 'name email');
    await patient.populate('createdBy', 'name');

    res.status(201).json({
      success: true,
      message: 'Patient record created successfully',
      data: {
        patient
      }
    });
  } catch (error) {
    console.error('Create patient error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error creating patient record',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// @desc    Update patient record
// @route   PUT /api/patients/:id
// @access  Private
const updatePatient = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient record not found'
      });
    }

    // Check if user can update this record
    if (req.user.role === 'patient' && patient.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You can only update your own records.'
      });
    }

    const {
      diagnosis,
      treatment,
      notes,
      medications,
      vitalSigns,
      symptoms,
      allergies,
      followUpDate,
      priority,
      status
    } = req.body;

    // Update fields
    if (diagnosis !== undefined) patient.diagnosis = diagnosis;
    if (treatment !== undefined) patient.treatment = treatment;
    if (notes !== undefined) patient.notes = notes;
    if (medications !== undefined) patient.medications = medications;
    if (vitalSigns !== undefined) patient.vitalSigns = vitalSigns;
    if (symptoms !== undefined) patient.symptoms = symptoms;
    if (allergies !== undefined) patient.allergies = allergies;
    if (followUpDate !== undefined) patient.followUpDate = followUpDate;
    if (priority !== undefined) patient.priority = priority;
    if (status !== undefined) patient.status = status;

    patient.updatedBy = req.user._id;
    patient.updatedAt = new Date();

    await patient.save();

    // Populate the updated record
    await patient.populate('userId', 'name email phone');
    await patient.populate('doctorId', 'name email');
    await patient.populate('createdBy', 'name');
    await patient.populate('updatedBy', 'name');

    res.json({
      success: true,
      message: 'Patient record updated successfully',
      data: {
        patient
      }
    });
  } catch (error) {
    console.error('Update patient error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating patient record',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// @desc    Delete patient record
// @route   DELETE /api/patients/:id
// @access  Private (Doctors only)
const deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient record not found'
      });
    }

    await Patient.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Patient record deleted successfully'
    });
  } catch (error) {
    console.error('Delete patient error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error deleting patient record',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// @desc    Get patient statistics
// @route   GET /api/patients/stats/overview
// @access  Private (Doctors only)
const getPatientStats = async (req, res) => {
  try {
    const stats = await Patient.aggregate([
      {
        $group: {
          _id: null,
          totalRecords: { $sum: 1 },
          activeRecords: {
            $sum: { $cond: [{ $eq: ['$status', 'active'] }, 1, 0] }
          },
          completedRecords: {
            $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
          },
          urgentCases: {
            $sum: { $cond: [{ $eq: ['$priority', 'urgent'] }, 1, 0] }
          },
          highPriorityCases: {
            $sum: { $cond: [{ $eq: ['$priority', 'high'] }, 1, 0] }
          }
        }
      }
    ]);

    const result = stats[0] || {
      totalRecords: 0,
      activeRecords: 0,
      completedRecords: 0,
      urgentCases: 0,
      highPriorityCases: 0
    };

    res.json({
      success: true,
      data: {
        stats: result
      }
    });
  } catch (error) {
    console.error('Get patient stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error getting patient statistics',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

module.exports = {
  getPatients,
  getPatient,
  createPatient,
  updatePatient,
  deletePatient,
  getPatientStats
};
