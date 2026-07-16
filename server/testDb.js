import mongoose from 'mongoose';
import 'dotenv/config';
import dns from 'dns';

dns.setServers(['1.1.1.1', '1.0.0.1']);

const testConnection = async () => {
  try {
    const uri = process.env.MONGO_URI;
    console.log('Connecting to:', uri);
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000
    });
    console.log('Connected successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Connection error detailed:', error);
    process.exit(1);
  }
};

testConnection();
