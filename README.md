# Patient Records Management System

A comprehensive full-stack healthcare management system built with React frontend and Node.js/Express backend, featuring role-based access control, patient record management, and real-time data handling.

## 🚀 Features

### For Doctors
- **Dashboard Overview**: View patient statistics and recent activity
- **Patient Management**: Add, view, update, and delete patient records
- **Medical Records**: Comprehensive patient health information
- **Search & Filter**: Find patients by name, condition, or other criteria
- **Voice Search**: Advanced voice-powered patient search
- **Role-based Access**: Secure access to doctor-specific features

### For Patients
- **Personal Dashboard**: View personal medical records
- **Health History**: Access complete medical history
- **Profile Management**: Update personal information
- **Secure Access**: Patient-specific data access

### System Features
- **Authentication**: JWT-based secure login system
- **Database**: MongoDB with Mongoose ODM
- **API**: RESTful API with comprehensive endpoints
- **Security**: Rate limiting, CORS, helmet protection
- **Validation**: Input validation and error handling
- **Responsive Design**: Modern, mobile-friendly UI

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern React with hooks
- **React Bootstrap** - Responsive UI components
- **React Router** - Client-side routing
- **Context API** - State management
- **Fetch API** - HTTP client

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing

### Security & Middleware
- **helmet** - Security headers
- **cors** - Cross-origin resource sharing
- **express-rate-limit** - Rate limiting
- **express-validator** - Input validation
- **morgan** - HTTP request logger

## 📋 Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager
- **MongoDB** (local installation or MongoDB Atlas)
- **Git** for version control

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd patient-records
```

### 2. Backend Setup

#### Install Dependencies
```bash
cd patient-records-api
npm install
```

#### Environment Configuration
Create a `.env` file in the `patient-records-api` directory:
```env
# Server Configuration
PORT=3001
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/patient-records

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRE=7d

# Security Configuration
RATE_LIMIT_WINDOW=900000
RATE_LIMIT_MAX=100

# CORS Configuration
CORS_ORIGIN=http://localhost:3003
```

#### Start the Backend Server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

#### Seed the Database (Optional)
```bash
# Populate with sample data
node seed.js
```

### 3. Frontend Setup

#### Install Dependencies
```bash
cd ../patient-records-frontend
npm install
```

#### Environment Configuration
Create a `.env` file in the `patient-records-frontend` directory:
```env
REACT_APP_API_URL=http://localhost:3001/api
```

#### Start the Frontend Application
```bash
npm start
```

The frontend will be available at `http://localhost:3003`

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/change-password` - Change password

### Patient Management
- `GET /api/patients` - Get all patients (filtered by role)
- `GET /api/patients/:id` - Get single patient
- `POST /api/patients` - Create new patient (doctors only)
- `PUT /api/patients/:id` - Update patient
- `DELETE /api/patients/:id` - Delete patient (doctors only)
- `GET /api/patients/stats/overview` - Get patient statistics

### Health Check
- `GET /api/health` - API health status

## 👥 Sample User Accounts

After seeding the database, you can use these credentials:

### Doctor Accounts
- **Email**: doctor@hospital.com
- **Password**: password123

- **Email**: mchen@hospital.com
- **Password**: password123

### Patient Accounts
- **Email**: john.doe@email.com
- **Password**: password123

- **Email**: sarah.wilson@email.com
- **Password**: password123

## 🔧 Development Scripts

### Backend Scripts
```bash
cd patient-records-api

# Start development server
npm run dev

# Start production server
npm start

# Run tests
npm test

# Seed database
node seed.js
```

### Frontend Scripts
```bash
cd patient-records-frontend

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject from Create React App (not recommended)
npm run eject
```

## 📁 Project Structure

```
patient-records/
├── patient-records-api/          # Backend API
│   ├── config/                   # Database configuration
│   ├── controllers/              # Route controllers
│   ├── middleware/               # Custom middleware
│   ├── models/                   # Database models
│   ├── routes/                   # API routes
│   ├── seed.js                   # Database seeding
│   └── server.js                 # Main server file
├── patient-records-frontend/     # React Frontend
│   ├── public/                   # Static assets
│   ├── src/
│   │   ├── components/           # React components
│   │   ├── services/             # API services
│   │   ├── App.js                # Main App component
│   │   └── index.js              # Entry point
│   └── package.json
└── README.md                     # This file
```

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Role-based Access Control**: Different permissions for doctors and patients
- **Input Validation**: Comprehensive input sanitization
- **Rate Limiting**: Protection against brute force attacks
- **CORS Protection**: Secure cross-origin requests
- **Security Headers**: Helmet.js security headers
- **Password Hashing**: bcrypt password encryption

## 🧪 Testing

### Backend Testing
```bash
cd patient-records-api
npm test
```

### Frontend Testing
```bash
cd patient-records-frontend
npm test
```

## 🚀 Deployment

### Backend Deployment
1. Set `NODE_ENV=production` in environment variables
2. Configure production database URI
3. Use a process manager like PM2
4. Set up SSL certificates for HTTPS

### Frontend Deployment
1. Build the production bundle: `npm run build`
2. Deploy the `build` folder to your web server
3. Configure your web server to serve the React app

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support, please contact the development team or create an issue in the repository.

## 🔄 Updates

- **Version 1.0.0**: Initial release with core functionality
- **Version 1.1.0**: Added voice search and enhanced UI
- **Version 1.2.0**: Improved security and performance optimizations

---

**Built with ❤️ for healthcare professionals and patients**
