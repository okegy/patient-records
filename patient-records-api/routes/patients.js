const express = require('express');
const { body, param } = require('express-validator');
const { verifyToken, authorize } = require('../middleware/auth');
const {
  getPatients,
  getPatient,
  createPatient,
  updatePatient,
  deletePatient,
  getPatientStats
} = require('../controllers/patientController');

const router = express.Router();

// Validation rules
const createPatientValidation = [
  body('userId')
    .isMongoId()
    .withMessage('Valid user ID is required'),
  body('diagnosis')
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage('Diagnosis is required and must be less than 500 characters'),
  body('treatment')
    .trim()
    .isLength({ min: 1, max: 1000 })
    .withMessage('Treatment is required and must be less than 1000 characters'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high', 'urgent'])
    .withMessage('Priority must be low, medium, high, or urgent'),
  body('status')
    .optional()
    .isIn(['active', 'completed', 'cancelled'])
    .withMessage('Status must be active, completed, or cancelled')
];

const updatePatientValidation = [
  param('id')
    .isMongoId()
    .withMessage('Valid patient ID is required'),
  body('diagnosis')
    .optional()
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage('Diagnosis must be less than 500 characters'),
  body('treatment')
    .optional()
    .trim()
    .isLength({ min: 1, max: 1000 })
    .withMessage('Treatment must be less than 1000 characters'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high', 'urgent'])
    .withMessage('Priority must be low, medium, high, or urgent'),
  body('status')
    .optional()
    .isIn(['active', 'completed', 'cancelled'])
    .withMessage('Status must be active, completed, or cancelled')
];

const deletePatientValidation = [
  param('id')
    .isMongoId()
    .withMessage('Valid patient ID is required')
];

// Routes
// All routes require authentication
router.use(verifyToken);

// GET /api/patients - Get all patients (filtered by role)
router.get('/', getPatients);

// GET /api/patients/stats/overview - Get patient statistics (doctors only)
router.get('/stats/overview', authorize('doctor'), getPatientStats);

// GET /api/patients/:id - Get single patient
router.get('/:id', getPatient);

// POST /api/patients - Create new patient (doctors only)
router.post('/', authorize('doctor'), createPatientValidation, createPatient);

// PUT /api/patients/:id - Update patient
router.put('/:id', updatePatientValidation, updatePatient);

// DELETE /api/patients/:id - Delete patient (doctors only)
router.delete('/:id', authorize('doctor'), deletePatientValidation, deletePatient);

module.exports = router;
