import dotenv from 'dotenv';
import { connectDB } from '../config/database.js';
import Report from '../models/Report.js';

dotenv.config();

/**
 * Seed database with sample disaster reports
 * Run with: npm run seed
 */
const seedReports = async () => {
  try {
    // Connect to database
    await connectDB();

    // Clear existing reports (optional - comment out if you want to keep existing data)
    // await Report.deleteMany({});

    // Sample reports
    const sampleReports = [
      {
        userId: 'sample-user-1',
        location: 'Meerut, Uttar Pradesh',
        coordinates: { lat: 28.983, lng: 77.706 },
        problemType: 'Flood',
        description: 'Water level rising in nearby colony. Multiple houses affected.',
        status: 'pending',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
      },
      {
        userId: 'sample-user-2',
        location: 'Mumbai, Maharashtra',
        coordinates: { lat: 19.0760, lng: 72.8777 },
        problemType: 'Fire',
        description: 'Building fire reported in commercial area. Fire department alerted.',
        status: 'in-progress',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) // 1 day ago
      },
      {
        userId: 'sample-user-3',
        location: 'Assam',
        coordinates: { lat: 26.2006, lng: 92.9376 },
        problemType: 'Flood',
        description: 'Severe flooding in multiple districts. Evacuation in progress.',
        status: 'in-progress',
        createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000) // 5 hours ago
      },
      {
        userId: 'sample-user-4',
        location: 'Delhi',
        coordinates: { lat: 28.6139, lng: 77.2090 },
        problemType: 'Earthquake',
        description: 'Minor tremors felt in the area. No major damage reported.',
        status: 'resolved',
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // 7 days ago
      },
      {
        userId: 'sample-user-5',
        location: 'Kerala',
        coordinates: { lat: 10.8505, lng: 76.2711 },
        problemType: 'Landslide',
        description: 'Landslide blocking major highway. Traffic diverted.',
        status: 'pending',
        createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000) // 3 hours ago
      }
    ];

    // Insert sample reports
    const inserted = await Report.insertMany(sampleReports);

    console.log(`✅ Successfully seeded ${inserted.length} reports!`);
    console.log('Sample reports created:');
    inserted.forEach((report, index) => {
      console.log(`${index + 1}. ${report.problemType} in ${report.location} - Status: ${report.status}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run seed function
seedReports();

