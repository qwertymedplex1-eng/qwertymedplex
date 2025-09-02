# Medical Device Risk Assessment Platform

A comprehensive web application that enables hospitals to evaluate risks in medical devices from various manufacturers, purchase fault-free devices, report failures, and provide feedback for continuous improvement. Manufacturers can gain insights into their products to reduce faults, while super admins manage users and entities.

## 🏗️ Architecture

- **Frontend**: React.js with Tailwind CSS for responsive design
- **Backend**: Node.js with Express.js RESTful API
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT-based authentication with role-based access control
- **Charts**: Chart.js with react-chartjs-2 for data visualization
- **Security**: bcrypt for password hashing, rate limiting, CORS protection

## 🚀 Features

### For Hospitals (Medical Users)
- **Device Risk Assessment**: Check risk levels for medical devices
- **Risk Analysis**: View detailed risk breakdowns with charts and alternatives
- **Failure Reporting**: Report device failures and issues
- **Feedback System**: Provide feedback on device assessments
- **Dashboard**: Overview of recent risk checks and quick access

### For Manufacturers
- **Analytics Dashboard**: View device performance metrics and insights
- **Failure Reports**: Monitor reported issues with their devices
- **Risk Trends**: Analyze risk patterns and improvement opportunities
- **Device Management**: View and manage device portfolio

### For Super Admins
- **User Management**: Manage hospital users and manufacturers
- **System Oversight**: Monitor platform usage and health
- **Data Management**: Access to all platform data and analytics

## 🛠️ Technology Stack

### Frontend Dependencies
- React 18.2.0
- React Router DOM 6.8.1
- React Hook Form 7.43.1
- React Toastify 9.1.1
- Axios 1.3.4
- Chart.js 4.2.1
- react-chartjs-2 5.2.0
- Tailwind CSS 3.2.7

### Backend Dependencies
- Express 4.18.2
- Mongoose 7.0.1
- jsonwebtoken 9.0.0
- bcryptjs 2.4.3
- cors 2.8.5
- helmet 6.0.1
- express-rate-limit 6.7.0
- express-validator 6.14.3
- morgan 1.10.0
- dotenv 16.0.3

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (v5.0 or higher)
- npm or yarn package manager

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd qwertymedplex
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
# Database
MONGO_URI=mongodb://localhost:27017/medical_device_risk_db

# JWT Secret (use a strong, random string in production)
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
FRONTEND_URL=http://localhost:12000
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

Create a `.env` file in the frontend directory:
```env
# API Configuration
REACT_APP_API_URL=http://localhost:5000/api

# Development Server Configuration
PORT=12000
HOST=0.0.0.0
DANGEROUSLY_DISABLE_HOST_CHECK=true
```

### 4. Database Setup

Make sure MongoDB is running on your system:

**On macOS (with Homebrew):**
```bash
brew services start mongodb-community
```

**On Ubuntu/Debian:**
```bash
sudo systemctl start mongod
```

**On Windows:**
Start MongoDB service from Services or run:
```bash
net start MongoDB
```

### 5. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

The application will be available at:
- Frontend: http://localhost:12000
- Backend API: http://localhost:5000

## 🗄️ Database Seeding

The application automatically seeds the database with sample data on first startup, including:

- **5 Manufacturers**: MediTech Solutions, CardioPlus, SurgicalTech Inc, SonoLabs, BioMed Corp
- **10 Medical Devices**: Various devices with risk assessments
- **5 Hospital Users**: Sample hospital accounts for testing
- **1 Super Admin**: Administrative account
- **Sample Risk Data**: Historical risk assessments and failure reports

### Sample Login Credentials

**Hospital Users:**
- Email: `hospital1@example.com` | Password: `password123`
- Email: `hospital2@example.com` | Password: `password123`
- Email: `hospital3@example.com` | Password: `password123`

**Manufacturers:**
- Email: `meditech@example.com` | Password: `password123`
- Email: `cardioplus@example.com` | Password: `password123`
- Email: `surgicaltech@example.com` | Password: `password123`

**Super Admin:**
- Email: `admin@medrisk.com` | Password: `admin123`

## 🔐 API Endpoints

### Authentication
- `POST /api/register` - Hospital user registration
- `POST /api/login` - Hospital user login
- `POST /api/register/manufacturer` - Manufacturer registration
- `POST /api/login/manufacturer` - Manufacturer login

### Risk Assessment (Hospital Users)
- `POST /api/risk/check` - Check device risk
- `POST /api/report_failure` - Report device failure
- `POST /api/continuous_learning` - Submit feedback

### Manufacturer (Manufacturer Users)
- `GET /api/manufacturer/devices` - Get manufacturer's devices

### Admin (Super Admin)
- `GET /api/admin/users` - List hospital users
- `GET /api/admin/manufacturers` - List manufacturers
- `POST /api/admin/activate_user` - Activate/deactivate user
- `DELETE /api/admin/delete_user/:email` - Delete user

### Utility
- `GET /api/health` - Health check
- `GET /api/devices` - List all devices

## 🎨 UI/UX Design

The platform features a professional, trust-inspiring design with:

- **Color Scheme**: Blues and whites for medical professionalism
- **Risk Indicators**: 
  - 🔴 Red for High Risk (>50%)
  - 🟡 Yellow for Medium Risk (20-50%)
  - 🟢 Green for Low Risk (<20%)
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Accessibility**: ARIA standards compliance for screen readers
- **Charts**: Interactive visualizations for risk analysis

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt for secure password storage
- **Rate Limiting**: Protection against brute force attacks
- **Input Validation**: Comprehensive validation on all endpoints
- **CORS Protection**: Configured for secure cross-origin requests
- **Role-Based Access**: Different access levels for different user types

## 🧪 Testing

### Manual Testing Checklist

**Authentication:**
- ✅ Hospital user registration and login
- ✅ Manufacturer registration and login
- ✅ JWT token validation
- ✅ Protected route access control

**Risk Assessment:**
- ✅ Device risk checking with manufacturer/device selection
- ✅ Risk results display with charts and alternatives
- ✅ Feedback submission
- ✅ Recent checks history

**Manufacturer Dashboard:**
- ✅ Analytics overview with metrics
- ✅ Chart.js visualizations
- ✅ Recent events filtering

**General:**
- ✅ Responsive design across devices
- ✅ Error handling and user feedback
- ✅ Navigation and routing

## 📁 Project Structure

```
qwertymedplex/
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   ├── riskController.js    # Risk assessment logic
│   │   ├── adminController.js   # Admin operations
│   │   ├── manufacturerController.js
│   │   └── deviceController.js
│   ├── middleware/
│   │   ├── auth.js             # JWT authentication
│   │   ├── validation.js       # Input validation
│   │   └── errorHandler.js     # Error handling
│   ├── models/
│   │   ├── User.js             # Hospital user schema
│   │   ├── Manufacturer.js     # Manufacturer schema
│   │   ├── Device.js           # Device schema
│   │   ├── FailureReport.js    # Failure report schema
│   │   └── Feedback.js         # Feedback schema
│   ├── routes/
│   │   ├── authRoutes.js       # Authentication routes
│   │   ├── riskRoutes.js       # Risk assessment routes
│   │   ├── adminRoutes.js      # Admin routes
│   │   ├── manufacturerRoutes.js
│   │   └── deviceRoutes.js
│   ├── utils/
│   │   ├── riskCalculator.js   # Risk calculation logic
│   │   └── seedDatabase.js     # Database seeding
│   ├── server.js               # Main server file
│   ├── package.json
│   └── .env
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js       # Navigation header
│   │   │   ├── Footer.js       # Footer component
│   │   │   └── ProtectedRoute.js # Route protection
│   │   ├── contexts/
│   │   │   └── AuthContext.js  # Authentication context
│   │   ├── pages/
│   │   │   ├── Landing.js      # Landing page
│   │   │   ├── Login.js        # Login page
│   │   │   ├── Register.js     # Registration page
│   │   │   ├── MedicalDashboard.js
│   │   │   ├── DeviceRiskChecker.js
│   │   │   ├── RiskAssessmentResult.js
│   │   │   └── ManufacturerDashboard.js
│   │   ├── services/
│   │   │   └── api.js          # API service layer
│   │   ├── utils/
│   │   │   └── constants.js    # App constants
│   │   ├── App.js              # Main app component
│   │   └── index.js            # Entry point
│   ├── package.json
│   ├── tailwind.config.js
│   └── .env
└── README.md
```

## 🚀 Deployment Considerations

### Environment Variables for Production

**Backend (.env):**
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/medical_device_risk_db
JWT_SECRET=your_production_jwt_secret_very_long_and_random
PORT=5000
NODE_ENV=production
FRONTEND_URL=https://your-frontend-domain.com
```

**Frontend (.env.production):**
```env
REACT_APP_API_URL=https://your-api-domain.com/api
```

### Security Checklist for Production

- [ ] Use strong, unique JWT secrets
- [ ] Enable MongoDB authentication
- [ ] Use HTTPS for all communications
- [ ] Implement proper logging and monitoring
- [ ] Set up database backups
- [ ] Configure firewall rules
- [ ] Use environment-specific configurations
- [ ] Implement proper error handling without exposing sensitive data

## 🔄 Future Enhancements

- **Machine Learning Integration**: Replace mock risk calculations with real ML models
- **Real-time Notifications**: WebSocket integration for live updates
- **Advanced Analytics**: More sophisticated reporting and insights
- **Mobile App**: React Native mobile application
- **API Documentation**: Swagger/OpenAPI documentation
- **Automated Testing**: Unit and integration test suites
- **CI/CD Pipeline**: Automated deployment pipeline
- **Multi-language Support**: Internationalization (i18n)

## 🐛 Troubleshooting

### Common Issues

**MongoDB Connection Error:**
- Ensure MongoDB is running
- Check connection string in .env
- Verify database permissions

**CORS Errors:**
- Check FRONTEND_URL in backend .env
- Verify API_URL in frontend .env
- Ensure both servers are running

**Authentication Issues:**
- Clear browser localStorage
- Check JWT_SECRET configuration
- Verify token expiration settings

**Port Conflicts:**
- Change PORT in .env files
- Kill existing processes on ports 5000/12000
- Use different port numbers if needed

## 📞 Support

For issues and questions:
1. Check the troubleshooting section above
2. Review the console logs for error messages
3. Ensure all environment variables are properly set
4. Verify MongoDB is running and accessible

## 📄 License

This project is developed for educational and demonstration purposes. Please ensure compliance with healthcare data regulations (HIPAA, GDPR, etc.) when handling real medical device data.

---

**Built with ❤️ using React, Tailwind CSS, Node.js, and MongoDB**