const mongoose = require('./db');
const Patient = require('./models/patient');
const Record = require('./models/record');
require('dotenv').config();

const insertDummyData = async () => {
  try {
    console.log('Starting dummy data insertion...');
    
    // Clear existing data
    console.log('Clearing existing data...');
    await Record.deleteMany({});
    await Patient.deleteMany({});
    console.log('Existing data cleared');

    // Create patients
    console.log('Creating patients...');
    const patients = [
      {
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '(555) 123-4567',
        date_of_birth: new Date('1985-03-15'),
        address: '123 Main St, Springfield, IL 62701',
        role: 'patient',
        password: 'password123',
        gender: 'male',
        emergency_contact: {
          name: 'Jane Doe',
          phone: '(555) 123-4568',
          relationship: 'spouse'
        }
      },
      {
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        phone: '(555) 987-6543',
        date_of_birth: new Date('1990-07-22'),
        address: '456 Oak Ave, Springfield, IL 62702',
        role: 'patient',
        password: 'password123',
        gender: 'female',
        emergency_contact: {
          name: 'Robert Smith',
          phone: '(555) 987-6544',
          relationship: 'father'
        }
      },
      {
        name: 'Michael Johnson',
        email: 'michael.johnson@example.com',
        phone: '(555) 456-7890',
        date_of_birth: new Date('1978-11-08'),
        address: '789 Pine Rd, Springfield, IL 62703',
        role: 'patient',
        password: 'password123',
        gender: 'male',
        emergency_contact: {
          name: 'Sarah Johnson',
          phone: '(555) 456-7891',
          relationship: 'wife'
        }
      },
      {
        name: 'Dr. Emily Johnson',
        email: 'emily.johnson@hospital.com',
        phone: '(555) 123-9999',
        date_of_birth: new Date('1975-05-10'),
        address: '321 Medical Plaza, Springfield, IL 62704',
        role: 'doctor',
        password: 'password123',
        gender: 'female'
      },
      {
        name: 'Dr. Robert Chen',
        email: 'robert.chen@hospital.com',
        phone: '(555) 456-8888',
        date_of_birth: new Date('1972-09-25'),
        address: '654 Health Center Dr, Springfield, IL 62705',
        role: 'doctor',
        password: 'password123',
        gender: 'male'
      },
      {
        name: 'Sarah Wilson',
        email: 'sarah.wilson@example.com',
        phone: '(555) 789-0123',
        date_of_birth: new Date('1995-12-03'),
        address: '147 Elm Street, Springfield, IL 62706',
        role: 'patient',
        password: 'password123',
        gender: 'female',
        emergency_contact: {
          name: 'Mark Wilson',
          phone: '(555) 789-0124',
          relationship: 'brother'
        }
      }
    ];

    const insertedPatients = await Patient.insertMany(patients);
    console.log(`${insertedPatients.length} patients created successfully`);

    // Separate patients and doctors for record creation
    const patientUsers = insertedPatients.filter(p => p.role === 'patient');
    const doctorUsers = insertedPatients.filter(p => p.role === 'doctor');

    if (doctorUsers.length === 0) {
      throw new Error('No doctors found to create records');
    }

    // Create medical records
    console.log('Creating medical records...');
    const records = [
      {
        patient_id: patientUsers[0]._id,
        doctor_id: doctorUsers[0]._id,
        diagnosis: 'Common Cold',
        treatment: 'Rest, fluids, and over-the-counter pain relievers',
        notes: 'Patient reported symptoms for 3 days. Mild fever and congestion. Advised to return if symptoms worsen.',
        record_date: new Date('2023-10-01'),
        status: 'completed',
        priority: 'low',
        medications: [
          {
            name: 'Acetaminophen',
            dosage: '500mg',
            frequency: 'Every 6 hours as needed',
            duration: '5 days',
            instructions: 'Take with food to avoid stomach upset'
          }
        ],
        vital_signs: {
          blood_pressure: { systolic: 118, diastolic: 72 },
          heart_rate: 78,
          temperature: 100.4,
          weight: 175,
          height: 70,
          oxygen_saturation: 98
        },
        symptoms: ['fever', 'congestion', 'sore throat'],
        follow_up_date: new Date('2023-10-08')
      },
      {
        patient_id: patientUsers[1]._id,
        doctor_id: doctorUsers[0]._id,
        diagnosis: 'Hypertension - Stage 1',
        treatment: 'Lifestyle modifications and ACE inhibitor',
        notes: 'Blood pressure consistently elevated. Started on medication. Dietary counseling provided.',
        record_date: new Date('2023-09-15'),
        status: 'active',
        priority: 'medium',
        medications: [
          {
            name: 'Lisinopril',
            dosage: '10mg',
            frequency: 'Once daily',
            duration: 'Ongoing',
            instructions: 'Take at same time each day, preferably morning'
          }
        ],
        vital_signs: {
          blood_pressure: { systolic: 145, diastolic: 92 },
          heart_rate: 82,
          temperature: 98.6,
          weight: 160,
          height: 65,
          oxygen_saturation: 99
        },
        symptoms: ['headache', 'dizziness'],
        allergies: ['penicillin'],
        follow_up_date: new Date('2023-12-15')
      },
      {
        patient_id: patientUsers[0]._id,
        doctor_id: doctorUsers[0]._id,
        diagnosis: 'Follow-up - Common Cold',
        treatment: 'Continued rest and symptomatic treatment',
        notes: 'Symptoms improving significantly. Fever resolved. Minimal congestion remains.',
        record_date: new Date('2023-10-08'),
        status: 'completed',
        priority: 'low',
        vital_signs: {
          blood_pressure: { systolic: 120, diastolic: 75 },
          heart_rate: 72,
          temperature: 98.6,
          weight: 175,
          height: 70,
          oxygen_saturation: 99
        },
        symptoms: ['mild congestion']
      },
      {
        patient_id: patientUsers[2]._id,
        doctor_id: doctorUsers[1]._id,
        diagnosis: 'Type 2 Diabetes Mellitus',
        treatment: 'Metformin and lifestyle modifications',
        notes: 'New diagnosis. HbA1c 8.2%. Extensive patient education provided. Referral to dietitian scheduled.',
        record_date: new Date('2023-11-20'),
        status: 'active',
        priority: 'high',
        medications: [
          {
            name: 'Metformin',
            dosage: '500mg',
            frequency: 'Twice daily with meals',
            duration: 'Ongoing',
            instructions: 'Start with one tablet daily for first week, then increase to twice daily'
          }
        ],
        vital_signs: {
          blood_pressure: { systolic: 135, diastolic: 85 },
          heart_rate: 88,
          temperature: 98.4,
          weight: 195,
          height: 72,
          oxygen_saturation: 97
        },
        symptoms: ['increased thirst', 'frequent urination', 'fatigue'],
        follow_up_date: new Date('2024-01-20')
      },
      {
        patient_id: patientUsers[3]._id,
        doctor_id: doctorUsers[0]._id,
        diagnosis: 'Annual Physical Examination',
        treatment: 'Preventive care and health maintenance',
        notes: 'Overall health excellent. All screening tests within normal limits. Recommended continuation of current exercise routine.',
        record_date: new Date('2023-12-01'),
        status: 'completed',
        priority: 'low',
        vital_signs: {
          blood_pressure: { systolic: 115, diastolic: 70 },
          heart_rate: 65,
          temperature: 98.2,
          weight: 135,
          height: 64,
          oxygen_saturation: 99
        },
        follow_up_date: new Date('2024-12-01')
      },
      {
        patient_id: patientUsers[1]._id,
        doctor_id: doctorUsers[1]._id,
        diagnosis: 'Anxiety Disorder - Generalized',
        treatment: 'Cognitive behavioral therapy and SSRI',
        notes: 'Patient reports increased anxiety over past 6 months. Work-related stress identified as trigger. Therapy referral made.',
        record_date: new Date('2023-11-10'),
        status: 'active',
        priority: 'medium',
        medications: [
          {
            name: 'Sertraline',
            dosage: '25mg',
            frequency: 'Once daily',
            duration: 'Ongoing - will reassess in 8 weeks',
            instructions: 'Take with food. May cause initial drowsiness'
          }
        ],
        vital_signs: {
          blood_pressure: { systolic: 125, diastolic: 80 },
          heart_rate: 95,
          temperature: 98.5,
          weight: 160,
          height: 65,
          oxygen_saturation: 98
        },
        symptoms: ['restlessness', 'difficulty concentrating', 'sleep disturbance'],
        follow_up_date: new Date('2024-01-10')
      }
    ];

    const insertedRecords = await Record.insertMany(records);
    console.log(`${insertedRecords.length} medical records created successfully`);

    // Display summary
    console.log('\n=== DUMMY DATA INSERTION COMPLETE ===');
    console.log(`Total Patients: ${patientUsers.length}`);
    console.log(`Total Doctors: ${doctorUsers.length}`);
    console.log(`Total Records: ${insertedRecords.length}`);
    
    console.log('\n=== LOGIN CREDENTIALS ===');
    console.log('DOCTORS:');
    doctorUsers.forEach(doctor => {
      console.log(`  Email: ${doctor.email} | Password: password123`);
    });
    
    console.log('\nPATIENTS:');
    patientUsers.forEach(patient => {
      console.log(`  Email: ${patient.email} | Password: password123`);
    });

    console.log('\n=== DATABASE STATISTICS ===');
    const activeRecords = await Record.countDocuments({ status: 'active' });
    const completedRecords = await Record.countDocuments({ status: 'completed' });
    const highPriorityRecords = await Record.countDocuments({ priority: 'high' });
    
    console.log(`Active Records: ${activeRecords}`);
    console.log(`Completed Records: ${completedRecords}`);
    console.log(`High Priority Records: ${highPriorityRecords}`);

    console.log('\nDummy data insertion completed successfully! 🎉');
    
  } catch (error) {
    console.error('❌ Error inserting dummy data:', error);
    if (error.name === 'ValidationError') {
      console.error('Validation errors:', Object.values(error.errors).map(err => err.message));
    }
  } finally {
    // Close connection
    try {
      await mongoose.connection.close();
      console.log('Database connection closed');
    } catch (err) {
      console.error('Error closing database connection:', err);
    }
  }
};

// Run the insertion
insertDummyData();