
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Property from './models/Property.js';

dotenv.config();

const sampleProperties = [
  {
    title: 'Modern 2 BHK Apartment',
    location: 'Kolhapur, Maharashtra',
    rent: 12000,
    description: 'Spacious apartment with a comfortable living area.',
    bedrooms: 2,
    propertyType: 'Apartment'
  },
  {
    title: 'Cozy 1 BHK Flat',
    location: 'Pune, Maharashtra',
    rent: 8500,
    description: 'Affordable flat suitable for students and working people.',
    bedrooms: 1,
    propertyType: 'Flat'
  },
  {
    title: 'Family 3 BHK House',
    location: 'Mumbai, Maharashtra',
    rent: 25000,
    description: 'Large family house with three bedrooms.',
    bedrooms: 3,
    propertyType: 'House'
  }
];

async function seedDatabase() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing in .env');
    }

    await mongoose.connect(process.env.MONGO_URI);

    const count = await Property.countDocuments();

    if (count === 0) {
      await Property.insertMany(sampleProperties);
      console.log('Sample properties added successfully!');
    } else {
      console.log('Properties already exist. Seed skipped.');
    }
  } catch (error) {
    console.error('Seed error:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
        
