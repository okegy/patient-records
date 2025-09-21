#!/usr/bin/env node

/**
 * Simple API Testing Script for Patient Records System
 * This script tests the API endpoints without requiring a database connection
 */

const API_BASE_URL = 'http://localhost:3001/api';

// Test data
const testCredentials = {
  email: 'test@example.com',
  password: 'password123'
};

const testPatientData = {
  name: 'John Doe',
  age: 35,
  gender: 'Male',
  phone: '+1234567890',
  email: 'john.doe@email.com',
  address: '123 Test Street, Test City, TC 12345',
  emergencyContact: {
    name: 'Jane Doe',
    relationship: 'Spouse',
    phone: '+1987654321'
  },
  medicalInfo: {
    bloodType: 'O+',
    allergies: 'Penicillin',
    conditions: 'Hypertension',
    medications: 'Lisinopril 10mg daily',
    height: '5ft 10in',
    weight: '180 lbs'
  },
  insurance: {
    provider: 'Test Insurance Co',
    policyNumber: 'POL123456789',
    groupNumber: 'GRP987654321'
  }
};

async function testHealthEndpoint() {
  console.log('\n🩺 Testing Health Endpoint...');
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    const data = await response.json();
    console.log('✅ Health Check:', data);
    return response.ok;
  } catch (error) {
    console.log('❌ Health Check Failed:', error.message);
    return false;
  }
}

async function testRegistration() {
  console.log('\n📝 Testing User Registration...');
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: testCredentials.email.split('@')[0],
        email: testCredentials.email,
        password: testCredentials.password,
        role: 'patient'
      })
    });

    const data = await response.json();
    console.log('📝 Registration Response:', data);
    return response.ok;
  } catch (error) {
    console.log('❌ Registration Failed:', error.message);
    return false;
  }
}

async function testLogin() {
  console.log('\n🔐 Testing User Login...');
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testCredentials)
    });

    const data = await response.json();
    console.log('🔐 Login Response:', data);
    return response.ok;
  } catch (error) {
    console.log('❌ Login Failed:', error.message);
    return false;
  }
}

async function testPatientCreation(token) {
  console.log('\n👥 Testing Patient Creation...');
  try {
    const response = await fetch(`${API_BASE_URL}/patients`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(testPatientData)
    });

    const data = await response.json();
    console.log('👥 Patient Creation Response:', data);
    return response.ok;
  } catch (error) {
    console.log('❌ Patient Creation Failed:', error.message);
    return false;
  }
}

async function testPatientRetrieval(token) {
  console.log('\n📋 Testing Patient Retrieval...');
  try {
    const response = await fetch(`${API_BASE_URL}/patients`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    const data = await response.json();
    console.log('📋 Patient Retrieval Response:', data);
    return response.ok;
  } catch (error) {
    console.log('❌ Patient Retrieval Failed:', error.message);
    return false;
  }
}

async function runTests() {
  console.log('🚀 Starting Patient Records API Tests...\n');

  // Test 1: Health Check
  const healthOk = await testHealthEndpoint();

  if (!healthOk) {
    console.log('\n❌ API server is not responding. Please make sure the backend server is running on port 3001.');
    console.log('💡 Run: cd patient-records-api && npm run dev');
    return;
  }

  // Test 2: Registration
  const registerOk = await testRegistration();

  // Test 3: Login
  const loginOk = await testLogin();

  if (!loginOk) {
    console.log('\n❌ Login failed. This might be expected if the database is not connected.');
    console.log('💡 For full testing, please set up MongoDB or use MongoDB Atlas.');
    return;
  }

  // Test 4: Get auth token for further tests
  let token = null;
  try {
    const loginResponse = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testCredentials)
    });

    if (loginResponse.ok) {
      const loginData = await loginResponse.json();
      token = loginData.token;
    }
  } catch (error) {
    console.log('Could not get auth token:', error.message);
  }

  // Test 5: Patient operations (if token available)
  if (token) {
    await testPatientCreation(token);
    await testPatientRetrieval(token);
  }

  console.log('\n✅ API Testing completed!');
  console.log('\n📊 Test Summary:');
  console.log('- Health Check:', healthOk ? '✅ PASS' : '❌ FAIL');
  console.log('- Registration:', registerOk ? '✅ PASS' : '❌ FAIL');
  console.log('- Login:', loginOk ? '✅ PASS' : '❌ FAIL');
  console.log('- Token Available:', token ? '✅ YES' : '❌ NO');
}

// Check if running in Node.js environment
if (typeof window === 'undefined') {
  runTests().catch(console.error);
} else {
  console.log('This script should be run with Node.js, not in a browser.');
}
