const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Manufacturer = require('../models/Manufacturer');
const Device = require('../models/Device');
const FailureReport = require('../models/FailureReport');
const Feedback = require('../models/Feedback');

// Load env vars
dotenv.config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('Database connection error:', error.message);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Manufacturer.deleteMany();
    await Device.deleteMany();
    await FailureReport.deleteMany();
    await Feedback.deleteMany();

    console.log('Cleared existing data...');

    // Create super admin
    const superAdmin = await User.create({
      email: 'admin@medrisk.com',
      password: 'admin123',
      hospitalName: 'System Administration',
      role: 'superadmin'
    });

    console.log('Created super admin...');

    // Create hospital users
    const hospitalUsers = await User.create([
      {
        email: 'alice@cityhospital.com',
        password: 'password123',
        hospitalName: 'City General Hospital',
        role: 'hospital'
      },
      {
        email: 'bob@stmarys.com',
        password: 'password123',
        hospitalName: 'St. Mary\'s Medical Center',
        role: 'hospital'
      },
      {
        email: 'carol@regionalhospital.com',
        password: 'password123',
        hospitalName: 'Regional Medical Hospital',
        role: 'hospital'
      },
      {
        email: 'david@universityhospital.com',
        password: 'password123',
        hospitalName: 'University Hospital',
        role: 'hospital'
      },
      {
        email: 'eve@childrenshospital.com',
        password: 'password123',
        hospitalName: 'Children\'s Hospital',
        role: 'hospital'
      }
    ]);

    console.log('Created hospital users...');

    // Create manufacturers
    const manufacturers = await Manufacturer.create([
      {
        email: 'contact@meditech.com',
        name: 'MediTech Solutions',
        password: 'manufacturer123',
        description: 'Leading provider of cardiac monitoring devices',
        website: 'https://meditech.com'
      },
      {
        email: 'info@neurocorp.com',
        name: 'NeuroCorp',
        password: 'manufacturer123',
        description: 'Specialized in neurological diagnostic equipment',
        website: 'https://neurocorp.com'
      },
      {
        email: 'support@sonolabs.com',
        name: 'SonoLabs',
        password: 'manufacturer123',
        description: 'Ultrasound and imaging technology experts',
        website: 'https://sonolabs.com'
      },
      {
        email: 'hello@cardioplus.com',
        name: 'CardioPlus',
        password: 'manufacturer123',
        description: 'Cardiovascular medical devices and accessories',
        website: 'https://cardioplus.com'
      },
      {
        email: 'contact@surgicaltech.com',
        name: 'SurgicalTech Inc',
        password: 'manufacturer123',
        description: 'Advanced surgical instruments and robotics',
        website: 'https://surgicaltech.com'
      }
    ]);

    console.log('Created manufacturers...');

    // Create devices with risk data
    const devices = [];
    
    // MediTech devices
    devices.push(
      {
        name: 'CardioMon 3000',
        manufacturerId: manufacturers[0]._id,
        manufacturerName: manufacturers[0].name,
        category: 'Monitoring',
        model: 'CM-3000',
        description: 'Advanced cardiac monitoring system with real-time analytics',
        risks: [
          {
            reason: 'Battery failure detected in cold environments',
            severity: 'Medium',
            date: new Date('2023-01-15'),
            description: 'Device battery drains faster in temperatures below 10°C',
            country: 'USA',
            actionSummary: 'Firmware update released to optimize power management'
          },
          {
            reason: 'Sensor calibration drift over time',
            severity: 'Low',
            date: new Date('2023-03-22'),
            description: 'Minor calibration issues after 6 months of continuous use',
            country: 'CAN',
            actionSummary: 'Maintenance schedule updated, calibration reminder added'
          }
        ]
      },
      {
        name: 'CardioMon 2000',
        manufacturerId: manufacturers[0]._id,
        manufacturerName: manufacturers[0].name,
        category: 'Monitoring',
        model: 'CM-2000',
        description: 'Reliable cardiac monitoring for general use',
        risks: [
          {
            reason: 'Display flickering in bright light',
            severity: 'Low',
            date: new Date('2023-02-10'),
            description: 'Screen visibility issues under direct sunlight',
            country: 'USA',
            actionSummary: 'Anti-glare screen protector recommended'
          }
        ]
      }
    );

    // NeuroCorp devices
    devices.push(
      {
        name: 'NeuroScan X',
        manufacturerId: manufacturers[1]._id,
        manufacturerName: manufacturers[1].name,
        category: 'Diagnostic',
        model: 'NS-X1',
        description: 'High-resolution neurological scanning system',
        risks: [
          {
            reason: 'Software crash during long scans',
            severity: 'High',
            date: new Date('2023-01-08'),
            description: 'System crashes after 2+ hour continuous scanning sessions',
            country: 'UK',
            actionSummary: 'Critical software patch deployed'
          },
          {
            reason: 'Magnetic field interference',
            severity: 'High',
            date: new Date('2023-02-14'),
            description: 'Interference from nearby MRI machines affects readings',
            country: 'GER',
            actionSummary: 'Shielding upgrade kit provided'
          },
          {
            reason: 'Cooling system malfunction',
            severity: 'Medium',
            date: new Date('2023-03-05'),
            description: 'Overheating during extended use in warm environments',
            country: 'IND',
            actionSummary: 'Enhanced cooling system installed'
          }
        ]
      },
      {
        name: 'NeuroScan Lite',
        manufacturerId: manufacturers[1]._id,
        manufacturerName: manufacturers[1].name,
        category: 'Diagnostic',
        model: 'NS-L1',
        description: 'Compact neurological diagnostic tool',
        risks: [
          {
            reason: 'Electrode connection issues',
            severity: 'Medium',
            date: new Date('2023-04-12'),
            description: 'Intermittent connection problems with electrode leads',
            country: 'USA',
            actionSummary: 'Connector redesign in progress'
          }
        ]
      }
    );

    // SonoLabs devices
    devices.push(
      {
        name: 'UltraSound Pro',
        manufacturerId: manufacturers[2]._id,
        manufacturerName: manufacturers[2].name,
        category: 'Diagnostic',
        model: 'US-PRO',
        description: 'Professional ultrasound imaging system',
        risks: [
          {
            reason: 'Image quality degradation',
            severity: 'Medium',
            date: new Date('2023-01-20'),
            description: 'Image clarity reduces after 1000+ hours of use',
            country: 'FRA',
            actionSummary: 'Transducer replacement program initiated'
          },
          {
            reason: 'Touch screen responsiveness',
            severity: 'Low',
            date: new Date('2023-03-15'),
            description: 'Occasional touch screen lag during operation',
            country: 'USA',
            actionSummary: 'Software optimization update released'
          }
        ]
      },
      {
        name: 'UltraSound Mini',
        manufacturerId: manufacturers[2]._id,
        manufacturerName: manufacturers[2].name,
        category: 'Diagnostic',
        model: 'US-MINI',
        description: 'Portable ultrasound for point-of-care use',
        risks: []
      }
    );

    // CardioPlus devices
    devices.push(
      {
        name: 'Bandage Smart',
        manufacturerId: manufacturers[3]._id,
        manufacturerName: manufacturers[3].name,
        category: 'Therapeutic',
        model: 'BS-001',
        description: 'Smart bandage with integrated sensors',
        risks: [
          {
            reason: 'Instruction correction detected in bandage',
            severity: 'Low',
            date: new Date('2022-02-16'),
            description: 'Minor labeling error in application instructions',
            country: 'IND',
            actionSummary: 'Corrected labeling in new production batches'
          }
        ]
      },
      {
        name: 'Heart Monitor Pro',
        manufacturerId: manufacturers[3]._id,
        manufacturerName: manufacturers[3].name,
        category: 'Monitoring',
        model: 'HM-PRO',
        description: 'Advanced heart rate monitoring device',
        risks: [
          {
            reason: 'Strap material allergic reactions',
            severity: 'Medium',
            date: new Date('2023-02-28'),
            description: 'Some patients experience skin irritation from strap material',
            country: 'USA',
            actionSummary: 'Hypoallergenic strap option introduced'
          }
        ]
      }
    );

    // SurgicalTech devices
    devices.push(
      {
        name: 'RoboSurg Assistant',
        manufacturerId: manufacturers[4]._id,
        manufacturerName: manufacturers[4].name,
        category: 'Surgical',
        model: 'RSA-2000',
        description: 'Robotic surgical assistance system',
        risks: [
          {
            reason: 'Calibration drift during surgery',
            severity: 'High',
            date: new Date('2023-01-30'),
            description: 'Precision degradation during long surgical procedures',
            country: 'USA',
            actionSummary: 'Real-time calibration monitoring implemented'
          },
          {
            reason: 'Network connectivity issues',
            severity: 'Medium',
            date: new Date('2023-03-10'),
            description: 'Intermittent connection drops affecting remote monitoring',
            country: 'UK',
            actionSummary: 'Network redundancy system installed'
          }
        ]
      },
      {
        name: 'Precision Scalpel',
        manufacturerId: manufacturers[4]._id,
        manufacturerName: manufacturers[4].name,
        category: 'Surgical',
        model: 'PS-100',
        description: 'High-precision surgical scalpel with vibration control',
        risks: [
          {
            reason: 'Blade wear indicator malfunction',
            severity: 'Medium',
            date: new Date('2023-04-05'),
            description: 'Wear indicator sometimes fails to alert when blade needs replacement',
            country: 'GER',
            actionSummary: 'Sensor sensitivity adjustment and backup indicator added'
          }
        ]
      }
    );

    const createdDevices = await Device.create(devices);
    console.log('Created devices with risk data...');

    // Create some failure reports
    const failureReports = await FailureReport.create([
      {
        deviceId: createdDevices[2]._id, // NeuroScan X
        userId: hospitalUsers[0]._id,
        description: 'Device crashed during a critical brain scan procedure. Patient had to be rescheduled.',
        severity: 'High',
        category: 'Software',
        incidentDate: new Date('2023-04-15'),
        location: 'Neurology Department, Room 205',
        patientImpact: 'Moderate',
        actionsTaken: 'Restarted device, completed scan on backup unit'
      },
      {
        deviceId: createdDevices[0]._id, // CardioMon 3000
        userId: hospitalUsers[1]._id,
        description: 'Battery died unexpectedly during patient monitoring in ICU.',
        severity: 'Medium',
        category: 'Electrical',
        incidentDate: new Date('2023-04-10'),
        location: 'ICU Ward 3',
        patientImpact: 'Minor',
        actionsTaken: 'Switched to backup power, replaced battery'
      }
    ]);

    console.log('Created failure reports...');

    // Create some feedback
    const feedback = await Feedback.create([
      {
        deviceId: createdDevices[1]._id, // CardioMon 2000
        userId: hospitalUsers[2]._id,
        feedbackText: 'Great device overall, very reliable. The display could be brighter for better visibility.',
        rating: 4,
        category: 'Usability'
      },
      {
        deviceId: createdDevices[5]._id, // UltraSound Mini
        userId: hospitalUsers[3]._id,
        feedbackText: 'Excellent portable solution. Easy to use and produces clear images.',
        rating: 5,
        category: 'Performance'
      },
      {
        deviceId: createdDevices[4]._id, // UltraSound Pro
        userId: hospitalUsers[4]._id,
        feedbackText: 'Good image quality but the touch screen can be unresponsive at times.',
        rating: 3,
        category: 'Reliability'
      }
    ]);

    console.log('Created feedback...');

    console.log('\n=== SEEDING COMPLETED ===');
    console.log('\nLogin Credentials:');
    console.log('\nSuper Admin:');
    console.log('Email: admin@medrisk.com');
    console.log('Password: admin123');
    
    console.log('\nHospital Users:');
    hospitalUsers.forEach(user => {
      console.log(`Email: ${user.email} | Password: password123 | Hospital: ${user.hospitalName}`);
    });
    
    console.log('\nManufacturers:');
    manufacturers.forEach(manufacturer => {
      console.log(`Email: ${manufacturer.email} | Password: manufacturer123 | Name: ${manufacturer.name}`);
    });

    console.log(`\nCreated ${createdDevices.length} devices with risk data`);
    console.log(`Created ${failureReports.length} failure reports`);
    console.log(`Created ${feedback.length} feedback entries`);

  } catch (error) {
    console.error('Seeding error:', error);
  }
};

const runSeed = async () => {
  await connectDB();
  await seedData();
  process.exit(0);
};

// Run seeding if this file is executed directly
if (require.main === module) {
  runSeed();
}

module.exports = { seedData };