# 🏥 Patient Records Management System

A comprehensive healthcare management system with role-based access control, built with Node.js, React, and MongoDB.

## 🚀 Features

### 👨‍⚕️ Doctor Features
- **Patient Management**: View, create, and manage patient profiles
- **Medical Records**: Access and manage all patient medical records
- **Patient History**: View detailed medical history with timeline
- **Statistics Dashboard**: Overview of patients and medical data
- **Role-based Access**: Secure access to doctor-only features

### 👥 Patient Features
- **Personal Dashboard**: View personal information and emergency contacts
- **Medical Records**: Access own medical history and records
- **Personal History**: View detailed personal medical timeline
- **Secure Access**: Patient-only access to personal data

### 🔐 Security Features
- **JWT Authentication**: Secure token-based authentication
- **Role-based Authorization**: Different access levels for doctors and patients
- **Password Hashing**: Secure password storage with bcrypt
- **Rate Limiting**: Protection against brute force attacks

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React** - UI framework
- **React Router** - Client-side routing
- **Context API** - State management
- **CSS3** - Styling with modern gradients and animations

## 📊 Database Schema

### Patient Model
```javascript
{
  name: String,
  email: String (unique),
  phone: String,
  date_of_birth: Date,
  address: String,
  role: String (patient/doctor),
  password: String (hashed),
  gender: String,
  emergency_contact: {
    name: String,
    phone: String,
    relationship: String
  }
}
```

### Medical Record Model
```javascript
{
  patient_id: ObjectId,
  doctor_id: ObjectId,
  diagnosis: String,
  treatment: String,
  notes: String,
  record_date: Date,
  status: String (active/completed/cancelled),
  medications: [{
    name: String,
    dosage: String,
    frequency: String,
    duration: String,
    instructions: String
  }],
  vital_signs: {
    blood_pressure: { systolic: Number, diastolic: Number },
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
  priority: String (low/medium/high/urgent)
}
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB)
- npm or yarn

### Installation

1. **Clone and Setup**
```bash
cd patient-records
```

2. **Install Dependencies**
```bash
# Backend
cd patient-records-api
npm install

# Frontend
cd ../patient-records-frontend
npm install
```

3. **Environment Setup**
Create `.env` file in `patient-records-api`:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=3000
NODE_ENV=development
SESSION_TIMEOUT=3600
CORS_ORIGIN=http://localhost:3001
```

4. **Start the System**
```bash
# Terminal 1 - Backend
cd patient-records-api
npm run dev

# Terminal 2 - Frontend
cd patient-records-frontend
npm start

# Terminal 3 - Seed Database
cd patient-records-api
node dummy_data.js
```

## 🌐 Access URLs

- **Frontend Application**: http://localhost:3001
- **Backend API**: http://localhost:3000
- **API Health Check**: http://localhost:3000/health

## 👤 Login Credentials

### Doctors
- **Email**: `emily.johnson@hospital.com`
- **Password**: `password123`

- **Email**: `robert.chen@hospital.com`
- **Password**: `password123`

### Patients
- **Email**: `john.doe@example.com`
- **Password**: `password123`

- **Email**: `jane.smith@example.com`
- **Password**: `password123`

- **Email**: `michael.johnson@example.com`
- **Password**: `password123`

## 📱 User Interface

### Dashboard Features
- **Modern Design**: Beautiful gradient backgrounds and smooth animations
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Role-based Navigation**: Different menus for doctors and patients
- **Real-time Data**: Live statistics and patient information

### Patient History Timeline
- **Visual Timeline**: Chronological view of medical records
- **Detailed Information**: Complete medical history with all details
- **Status Indicators**: Color-coded status and priority badges
- **Medical Data**: Vital signs, medications, symptoms, and treatments

## 🔧 API Endpoints

### Authentication
- `POST /login` - User login
- `POST /register` - User registration (dev only)

### Patients
- `GET /api/patients` - Get all patients (Doctor only)
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Create new patient (Doctor only)
- `DELETE /api/patients/:id` - Delete patient (Doctor only)
- `GET /api/patients/stats/overview` - Patient statistics (Doctor only)

### Medical Records
- `GET /api/records` - Get all records (Doctor only)
- `GET /api/records/:id` - Get record by ID
- `GET /api/records/patient/:patientId` - Get records by patient
- `POST /api/records` - Create new record (Doctor only)
- `PUT /api/records/:id` - Update record (Doctor only)
- `DELETE /api/records/:id` - Delete record (Doctor only)

## 🎨 UI Components

### Navigation
- **Responsive Navbar**: Role-based navigation menu
- **User Information**: Current user display
- **Logout Functionality**: Secure session termination

### Dashboard Cards
- **Statistics Display**: Key metrics and counts
- **Action Buttons**: Quick access to features
- **Information Panels**: Patient and doctor information

### History Timeline
- **Date Circles**: Visual date indicators
- **Record Cards**: Detailed medical information
- **Status Badges**: Color-coded status indicators
- **Medical Details**: Comprehensive health data

## 🔒 Security Features

### Authentication
- **JWT Tokens**: Secure authentication tokens
- **Password Hashing**: bcrypt encryption
- **Session Management**: Token expiration and renewal

### Authorization
- **Role-based Access**: Different permissions for doctors/patients
- **Route Protection**: Secure API endpoints
- **Resource Ownership**: Patients can only access own data

### Rate Limiting
- **Request Throttling**: Protection against abuse
- **IP-based Limiting**: Per-IP request limits
- **User-based Limiting**: Per-user request limits

## 📊 Sample Data

The system includes comprehensive dummy data:
- **5 Patients** with complete profiles
- **2 Doctors** with credentials
- **8 Medical Records** with detailed information
- **Vital Signs** and medical history
- **Medications** and treatment plans

## 🐛 Troubleshooting

### Common Issues
1. **Database Connection**: Check MongoDB URI in .env
2. **Port Conflicts**: Ensure ports 3000 and 3001 are available
3. **CORS Issues**: Verify CORS_ORIGIN in environment variables
4. **Authentication**: Check JWT_SECRET is set

### Debug Mode
Set `NODE_ENV=development` for detailed error messages and logging.

## 📝 Development Notes

### Code Structure
- **Modular Design**: Separate concerns with clear file organization
- **Error Handling**: Comprehensive error handling and validation
- **Security First**: Input validation and secure coding practices
- **Scalable Architecture**: Ready for future enhancements

### Future Enhancements
- **File Uploads**: Medical image and document storage
- **Notifications**: Email and SMS notifications
- **Reports**: Advanced reporting and analytics
- **Mobile App**: React Native mobile application

## 📄 License

This project is for educational and demonstration purposes.

---

**Built with ❤️ for healthcare management**
