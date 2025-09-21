const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const Patient = require('./models/patient');
const { createRateLimit } = require('./middleware/auth');
require('dotenv').config();
require('./db'); // Connect to MongoDB

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true
}));

// Rate limiting
app.use(createRateLimit(
  parseInt(process.env.RATE_LIMIT_WINDOW) || 15 * 60 * 1000, // 15 minutes
  parseInt(process.env.RATE_LIMIT_MAX) || 100 // max requests per window
));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Patient Records API is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Authentication endpoint
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  
  // Input validation
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  try {
    // Find user by email
    const patient = await Patient.findOne({ email: email.toLowerCase() });
    
    if (!patient) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Check password
    const validPassword = await patient.comparePassword(password);
    
    if (!validPassword) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Create JWT token
    const tokenPayload = {
      id: patient._id,
      email: patient.email,
      role: patient.role
    };

    const token = jwt.sign(
      tokenPayload,
      process.env.JWT_SECRET,
      { 
        expiresIn: process.env.SESSION_TIMEOUT ? `${process.env.SESSION_TIMEOUT}s` : '1h',
        issuer: 'patient-records-api',
        audience: 'patient-records-frontend'
      }
    );

    // Send response (don't include password)
    res.json({
      message: 'Login successful',
      token,
      user: {
        id: patient._id,
        name: patient.name,
        email: patient.email,
        role: patient.role
      }
    });

    console.log(`User logged in: ${patient.email} (${patient.role})`);
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error during authentication' });
  }
});

// Register endpoint (for development - in production this might be admin-only)
app.post('/register', async (req, res) => {
  if (process.env.NODE_ENV === 'production') {
    return res.status(403).json({ message: 'Registration disabled in production' });
  }

  const { name, email, password, role = 'patient' } = req.body;

  // Input validation
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are required' });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters long' });
  }

  try {
    // Check if user already exists
    const existingUser = await Patient.findOne({ email: email.toLowerCase() });
    
    if (existingUser) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    // Create new user
    const patient = new Patient({
      name,
      email: email.toLowerCase(),
      password,
      role,
      date_of_birth: req.body.date_of_birth || new Date('1990-01-01'),
      phone: req.body.phone || '000-000-0000',
      address: req.body.address || 'Address not provided'
    });

    await patient.save();

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: patient._id,
        name: patient.name,
        email: patient.email,
        role: patient.role
      }
    });

    console.log(`New user registered: ${patient.email} (${patient.role})`);
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// Password reset endpoint (basic implementation)
app.post('/forgot-password', async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }

  try {
    const patient = await Patient.findOne({ email: email.toLowerCase() });
    
    if (!patient) {
      // Don't reveal if email exists or not for security
      return res.json({ message: 'If the email exists, password reset instructions have been sent' });
    }

    // In a real application, you would:
    // 1. Generate a secure reset token
    // 2. Save it to the database with an expiration time
    // 3. Send an email with reset link
    
    // For development, just log it
    console.log(`Password reset requested for: ${email}`);
    
    res.json({ message: 'If the email exists, password reset instructions have been sent' });
  } catch (err) {
    console.error('Password reset error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// API Routes
const patientRoutes = require('./routes/patients');
const recordRoutes = require('./routes/records');

app.use('/api/patients', patientRoutes);
app.use('/api/records', recordRoutes);

// Serve static files (for frontend)
if (process.env.NODE_ENV === 'production') {
  app.use(express.static('public'));
  
  // Catch-all handler for client-side routing
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
  });
}

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    message: 'Route not found',
    path: req.originalUrl,
    method: req.method
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  
  // Don't leak error details in production
  if (process.env.NODE_ENV === 'production') {
    res.status(500).json({ message: 'Internal server error' });
  } else {
    res.status(500).json({ 
      message: 'Internal server error',
      error: err.message,
      stack: err.stack
    });
  }
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  process.exit(0);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🗄️ Database: ${process.env.MONGODB_URI ? 'Connected' : 'Not configured'}`);
  console.log(`🔑 JWT Secret: ${process.env.JWT_SECRET ? 'Configured' : 'Not configured'}`);
  console.log(`🌐 CORS Origin: ${process.env.CORS_ORIGIN || 'Default'}`);
  
  if (process.env.NODE_ENV !== 'production') {
    console.log(`\n📋 Available endpoints:`);
    console.log(`   POST /login - User authentication`);
    console.log(`   POST /register - User registration (dev only)`);
    console.log(`   GET  /health - Health check`);
    console.log(`   /api/patients - Patient management`);
    console.log(`   /api/records - Medical records`);
  }
});