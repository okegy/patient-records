require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Patient = require('./models/Patient');
const connectDB = require('./config/database');

const seedData = async () => {
  try {
    // Connect to database
    await connectDB();

    console.log('🌱 Starting database seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Patient.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create sample users
    const users = [
      {
        name: 'Dr. Emily Johnson',
        email: 'doctor@hospital.com',
        password: 'password123',
        role: 'doctor',
        phone: '+1-555-0101',
        gender: 'Female',
        address: '123 Medical Center Dr, Healthcare City, HC 12345'
      },
      {
        name: 'John Doe',
        email: 'john.doe@email.com',
        password: 'password123',
        role: 'patient',
        phone: '+1-555-0201',
        dateOfBirth: new Date('1985-03-15'),
        gender: 'Male',
        address: '456 Patient St, City, ST 67890',
        emergencyContact: {
          name: 'Jane Doe',
          relationship: 'Spouse',
          phone: '+1-555-0202'
        }
      },
      {
        name: 'Sarah Wilson',
        email: 'sarah.wilson@email.com',
        password: 'password123',
        role: 'patient',
        phone: '+1-555-0301',
        dateOfBirth: new Date('1992-07-22'),
        gender: 'Female',
        address: '789 Health Ave, Wellness City, WC 54321',
        emergencyContact: {
          name: 'Mike Wilson',
          relationship: 'Brother',
          phone: '+1-555-0302'
        }
      },
      {
        name: 'Dr. Michael Chen',
        email: 'mchen@hospital.com',
        password: 'password123',
        role: 'doctor',
        phone: '+1-555-0401',
        gender: 'Male',
        address: '123 Medical Center Dr, Healthcare City, HC 12345'
      }
    ];

    const createdUsers = await User.insertMany(users);
    console.log(`✅ Created ${createdUsers.length} users`);

    // Create sample patient records
    const patients = [
      {
        userId: createdUsers[1]._id, // John Doe
        doctorId: createdUsers[0]._id, // Dr. Emily Johnson
        diagnosis: 'Hypertension Management',
        treatment: 'Prescribed ACE inhibitors and lifestyle modifications. Regular blood pressure monitoring required.',
        notes: 'Patient shows good compliance with medication. Blood pressure readings have improved significantly.',
        medications: [
          {
            name: 'Lisinopril',
            dosage: '10mg',
            frequency: 'Once daily',
            duration: '3 months',
            instructions: 'Take with food'
          }
        ],
        vitalSigns: {
          bloodPressure: { systolic: 140, diastolic: 90 },
          heartRate: 72,
          temperature: 98.6,
          weight: 180,
          height: 70,
          bmi: 25.8,
          oxygenSaturation: 98
        },
        symptoms: ['Occasional headaches', 'Fatigue'],
        allergies: ['Penicillin'],
        followUpDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
        priority: 'medium',
        status: 'active'
      },
      {
        userId: createdUsers[2]._id, // Sarah Wilson
        doctorId: createdUsers[0]._id, // Dr. Emily Johnson
        diagnosis: 'Type 2 Diabetes',
        treatment: 'Metformin therapy initiated. Dietary counseling provided. Blood glucose monitoring.',
        notes: 'Patient is responding well to treatment. HbA1c levels have decreased from 8.2% to 7.1%.',
        medications: [
          {
            name: 'Metformin',
            dosage: '500mg',
            frequency: 'Twice daily',
            duration: 'Ongoing',
            instructions: 'Take with meals'
          }
        ],
        vitalSigns: {
          bloodPressure: { systolic: 125, diastolic: 80 },
          heartRate: 68,
          temperature: 98.4,
          weight: 145,
          height: 65,
          bmi: 24.1,
          oxygenSaturation: 99
        },
        symptoms: ['Increased thirst', 'Frequent urination'],
        allergies: ['Sulfa drugs'],
        followUpDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
        priority: 'high',
        status: 'active'
      },
      {
        userId: createdUsers[1]._id, // John Doe
        doctorId: createdUsers[3]._id, // Dr. Michael Chen
        diagnosis: 'Annual Physical Examination',
        treatment: 'Routine checkup completed. All systems normal. Updated vaccinations.',
        notes: 'Patient in excellent health. No significant findings. Recommended continued healthy lifestyle.',
        medications: [],
        vitalSigns: {
          bloodPressure: { systolic: 120, diastolic: 75 },
          heartRate: 65,
          temperature: 98.2,
          weight: 175,
          height: 70,
          bmi: 25.1,
          oxygenSaturation: 99
        },
        symptoms: [],
        allergies: ['Penicillin'],
        priority: 'low',
        status: 'completed'
      }
    ];

    const createdPatients = await Patient.insertMany(patients);
    console.log(`✅ Created ${createdPatients.length} patient records`);

    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📋 Sample Login Credentials:');
    console.log('Doctor: doctor@hospital.com / password123');
    console.log('Patient: john.doe@email.com / password123');
    console.log('Patient: sarah.wilson@email.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run seeding if this file is executed directly
if (require.main === module) {
  seedData();
}

module.exports = seedData;
