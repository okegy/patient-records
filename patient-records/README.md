# Patient Records Management System

A full-stack web application for managing patient records with role-based access control. Built with Node.js, Express, MongoDB, and React.

## Features

- **Role-based Access Control**: Separate views and permissions for doctors and patients
- **CRUD Operations**: Create, read, update, and delete patients and medical records
- **Authentication**: JWT-based authentication with secure password hashing
- **API Endpoints**: RESTful API for all operations
- **Responsive UI**: Modern React frontend with clean design
- **Docker Support**: Easy deployment with Docker Compose

## Tech Stack

### Backend
- Node.js & Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing
- CORS support
- Rate limiting

### Frontend
- React.js
- React Router for navigation
- Context API for state management
- Axios for API calls
- Responsive CSS

### Database
- MongoDB
- Mongoose ODM

## Project Structure

```
patient-records/
├── patient-records-api/          # Backend API
│   ├── models/                   # Database models
│   │   ├── patient.js           # Patient schema
│   │   ├── record.js            # Medical record schema
│   │   └── routes/              # API routes
│   ├── middleware/              # Authentication middleware
│   ├── db.js                    # Database connection
│   ├── server.js                # Main server file
│   ├── package.json
│   ├── Dockerfile
│   └── .env                     # Environment variables
├── patient-records-frontend/     # React frontend
│   ├── src/
│   │   ├── components/          # React components
│   │   ├── AuthContext.js       # Authentication context
│   │   ├── App.js               # Main app component
│   │   └── App.css              # Styles
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml            # Docker orchestration
└── README.md
```

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or cloud)
- Docker & Docker Compose (optional)

### Option 1: Run with Docker (Recommended)

1. **Clone and navigate to the project directory**
   ```bash
   cd patient-records
   ```

2. **Start all services with Docker Compose**
   ```bash
   docker-compose up --build
   ```

3. **Seed the database with dummy data**
   ```bash
   docker-compose exec backend npm run seed
   ```

4. **Access the application**
   - Frontend: http://localhost:3001
   - Backend API: http://localhost:3000

### Option 2: Run Locally

1. **Install backend dependencies**
   ```bash
   cd patient-records-api
   npm install
   ```

2. **Install frontend dependencies**
   ```bash
   cd ../patient-records-frontend
   npm install
   ```

3. **Start MongoDB**
   - Install MongoDB locally or use MongoDB Atlas
   - Update `MONGODB_URI` in `patient-records-api/.env`

4. **Seed the database**
   ```bash
   cd patient-records-api
   npm run seed
   ```

5. **Start the backend**
   ```bash
   npm run dev
   ```

6. **Start the frontend** (in a new terminal)
   ```bash
   cd patient-records-frontend
   npm start
   ```

7. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3000

## Demo Credentials

### Doctors
- Email: `emily.johnson@hospital.com`
- Password: `password123`

- Email: `robert.chen@hospital.com`
- Password: `password123`

### Patients
- Email: `john.doe@example.com`
- Password: `password123`

- Email: `jane.smith@example.com`
- Password: `password123`

## API Endpoints

### Authentication
- `POST /login` - User login
- `POST /register` - User registration (dev only)
- `POST /forgot-password` - Password reset

### Patients (Doctor only)
- `GET /api/patients` - Get all patients
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Create new patient
- `PUT /api/patients/:id` - Update patient
- `DELETE /api/patients/:id` - Delete patient
- `GET /api/patients/stats/overview` - Patient statistics

### Records
- `GET /api/records` - Get all records (Doctor only)
- `GET /api/records/:id` - Get record by ID
- `GET /api/records/patient/:patientId` - Get records by patient
- `POST /api/records` - Create new record (Doctor only)
- `PUT /api/records/:id` - Update record (Doctor only)
- `DELETE /api/records/:id` - Delete record (Doctor only)
- `GET /api/records/stats/overview` - Record statistics (Doctor only)

## Database Schema

### Patient Collection
```javascript
{
  name: String,
  email: String (unique),
  phone: String,
  date_of_birth: Date,
  address: String,
  role: String (enum: ['patient', 'doctor']),
  password: String (hashed),
  gender: String,
  emergency_contact: {
    name: String,
    phone: String,
    relationship: String
  }
}
```

### Record Collection
```javascript
{
  patient_id: ObjectId (ref: Patient),
  doctor_id: ObjectId (ref: Patient),
  diagnosis: String,
  treatment: String,
  notes: String,
  record_date: Date,
  status: String (enum: ['active', 'completed', 'cancelled']),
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
  priority: String (enum: ['low', 'medium', 'high', 'urgent'])
}
```

## Environment Variables

Create a `.env` file in the `patient-records-api` directory:

```env
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb://localhost:27017/patient_records
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
SESSION_TIMEOUT=3600
CORS_ORIGIN=http://localhost:3001
RATE_LIMIT_WINDOW=900000
RATE_LIMIT_MAX=100
```

## Development

### Running Tests
```bash
cd patient-records-api
npm test
```

### Linting
```bash
cd patient-records-api
npm run lint
```

### Building for Production
```bash
cd patient-records-frontend
npm run build
```

## Deployment

### Using Docker
```bash
docker-compose up -d --build
```

### Manual Deployment
1. Build the frontend: `npm run build`
2. Serve static files from `build/` directory
3. Set environment variables for production
4. Start the backend server

## Security Features

- JWT token-based authentication
- Password hashing with bcrypt
- Rate limiting
- CORS protection
- Input validation
- Role-based access control
- Secure headers

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

ISC License
