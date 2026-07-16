import mongoose from 'mongoose';
import env from './env.js';
import logger from './logger.js';

import dns from 'dns';

// Force Node.js to use Cloudflare DNS to resolve the MongoDB SRV record
dns.setServers(['1.1.1.1', '1.0.0.1']);

/**
 * Connect to MongoDB with retry logic
 */
const connectDB = async () => {
  try {
    const connectionString = `${env.MONGO_URI}/${env.DB_NAME}`;
    const conn = await mongoose.connect(connectionString, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });

    logger.info(`MongoDB connected: ${conn.connection.host}/${env.DB_NAME}`);

    mongoose.connection.on('error', (err) => {
      logger.error('MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      logger.warn('MongoDB disconnected. Attempting to reconnect...');
    });

    mongoose.connection.on('reconnected', () => {
      logger.info('MongoDB reconnected successfully');
    });

    return conn;
  } catch (error) {
    logger.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

/**
 * Gracefully close database connection
 */
const disconnectDB = async () => {
  try {
    await mongoose.connection.close();
    logger.info('MongoDB connection closed gracefully');
  } catch (error) {
    logger.error('Error closing MongoDB connection:', error.message);
  }
};

export { connectDB, disconnectDB };
export default connectDB;
