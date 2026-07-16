import 'dotenv/config';
import http from 'http';
import app from './app.js';
import connectDB from './config/db.js';
import logger from './config/logger.js';
import { initSockets } from './sockets/index.js';
import { initCronJobs } from './cron/index.js';

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

const startServer = async () => {
  try {
    // Connect to Database
    await connectDB();

    // Initialize WebSockets
    initSockets(server);

    // Initialize Cron Jobs
    initCronJobs();

    server.listen(PORT, () => {
      logger.info(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
      logger.info(`API Documentation available at http://localhost:${PORT}/api-docs`);
    });
  } catch (error) {
    logger.error(`Failed to start server: ${error.message}`);
    process.exit(1);
  }
};

// Handle unhandled rejections
process.on('unhandledRejection', (err) => {
  logger.error(`Unhandled Rejection: ${err.message}`);
  server.close(() => process.exit(1));
});

startServer();
