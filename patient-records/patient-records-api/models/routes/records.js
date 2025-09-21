const express = require('express');
const Record = require('../models/record');
const Patient = require('../models/patient');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Get all records (Doctor only)
router.get('/', auth, authorize('doctor'), async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const status = req.query.status;
    const search = req.query.search || '';

    let query = {};
    
    if (status && ['active', 'completed', 'cancelled'].includes(status)) {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { diagnosis: { $regex: search, $options: 'i' } },
        { treatment: { $regex: search, $options: 'i' } },
        { symptoms: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    const records = await Record.find(query)
      .sort({ record_date: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Record.countDocuments(query);

    res.json({
      records,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get record by ID (Doctor or patient owner)
router.get('/:id', auth, async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);
    
    if (!record) {
      return res.status(404).json({ message: 'Record not found' });
    }

    // Check if user is doctor or patient owner
    if (req.user.role !== 'doctor' && record.patient_id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get records by patient ID (Doctor or patient owner)
router.get('/patient/:patientId', auth, async (req, res) => {
  try {
    // Check if user is doctor or accessing own records
    if (req.user.role !== 'doctor' && req.user._id.toString() !== req.params.patientId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const records = await Record.find({ patient_id: req.params.patientId })
      .sort({ record_date: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Record.countDocuments({ patient_id: req.params.patientId });

    res.json({
      records,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new record (Doctor only)
router.post('/', auth, authorize('doctor'), async (req, res) => {
  try {
    // Verify patient exists
    const patient = await Patient.findById(req.body.patient_id);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    if (patient.role !== 'patient') {
      return res.status(400).json({ message: 'Cannot create record for non-patient user' });
    }

    const record = new Record({
      ...req.body,
      doctor_id: req.user._id
    });
    
    await record.save();
    await record.populate('patient_id', 'name email phone');
    await record.populate('doctor_id', 'name email');
    
    res.status(201).json({ 
      message: 'Record created successfully',
      record 
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      res.status(400).json({ message: errors.join(', ') });
    } else {
      res.status(400).json({ message: error.message });
    }
  }
});

// Update record (Doctor only)
router.put('/:id', auth, authorize('doctor'), async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);
    
    if (!record) {
      return res.status(404).json({ message: 'Record not found' });
    }

    // Only the doctor who created the record or any doctor can update it
    const updatedRecord = await Record.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updated_at: new Date() },
      { new: true, runValidators: true }
    );

    res.json({ 
      message: 'Record updated successfully',
      record: updatedRecord 
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      res.status(400).json({ message: errors.join(', ') });
    } else {
      res.status(400).json({ message: error.message });
    }
  }
});

// Delete record (Doctor only)
router.delete('/:id', auth, authorize('doctor'), async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);
    
    if (!record) {
      return res.status(404).json({ message: 'Record not found' });
    }

    await Record.findByIdAndDelete(req.params.id);
    res.json({ message: 'Record deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get records statistics (Doctor only)
router.get('/stats/overview', auth, authorize('doctor'), async (req, res) => {
  try {
    const totalRecords = await Record.countDocuments();
    const totalPatients = await Record.distinct('patient_id').then(ids => ids.length);
    
    // Records created in last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentRecords = await Record.countDocuments({
      created_at: { $gte: sevenDaysAgo }
    });
    
    // Status distribution
    const statusCounts = await Record.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    // Priority distribution
    const priorityCounts = await Record.aggregate([
      { $group: { _id: '$priority', count: { $sum: 1 } } }
    ]);

    // Records by month (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    
    const recordsByMonth = await Record.aggregate([
      { $match: { created_at: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: {
            year: { $year: '$created_at' },
            month: { $month: '$created_at' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    // Top diagnoses
    const topDiagnoses = await Record.aggregate([
      { $group: { _id: '$diagnosis', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    res.json({
      totalRecords,
      totalPatients,
      recentRecords,
      statusCounts,
      priorityCounts,
      recordsByMonth,
      topDiagnoses
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get upcoming follow-ups (Doctor only)
router.get('/follow-ups/upcoming', auth, authorize('doctor'), async (req, res) => {
  try {
    const today = new Date();
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);

    const followUps = await Record.find({
      follow_up_date: {
        $gte: today,
        $lte: nextWeek
      },
      status: 'active'
    }).sort({ follow_up_date: 1 });

    res.json(followUps);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Search records (Doctor only)
router.get('/search/advanced', auth, authorize('doctor'), async (req, res) => {
  try {
    const { 
      diagnosis, 
      treatment, 
      symptoms, 
      status, 
      priority,
      dateFrom, 
      dateTo,
      patientId
    } = req.query;

    let query = {};

    if (diagnosis) query.diagnosis = { $regex: diagnosis, $options: 'i' };
    if (treatment) query.treatment = { $regex: treatment, $options: 'i' };
    if (symptoms) query.symptoms = { $in: [new RegExp(symptoms, 'i')] };
    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (patientId) query.patient_id = patientId;

    if (dateFrom || dateTo) {
      query.record_date = {};
      if (dateFrom) query.record_date.$gte = new Date(dateFrom);
      if (dateTo) query.record_date.$lte = new Date(dateTo);
    }

    const records = await Record.find(query)
      .sort({ record_date: -1 })
      .limit(50);

    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;