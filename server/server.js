// 1️⃣ Load environment variables FIRST
require('dotenv').config({ path: './.env' });

// 2️⃣ Force DNS resolver to fix MongoDB Atlas SRV lookup errors
const dns = require('dns');
dns.setServers(['1.1.1.1', '8.8.8.8']);

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// Middleware
const allowedOrigins = ['http://localhost:5173', 'http://localhost:3000'];
if (process.env.CLIENT_URL) {
  allowedOrigins.push(process.env.CLIENT_URL);
}
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: '10mb' }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/subjects', require('./routes/subjects'));
app.use('/api/study', require('./routes/study'));
app.use('/api/revision', require('./routes/revision'));
app.use('/api/pyq', require('./routes/pyq'));
app.use('/api/mock', require('./routes/mock'));
app.use('/api/company', require('./routes/company'));
app.use('/api', require('./routes/analytics'));
app.use('/api/tasks', require('./routes/tasks'));

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok', timestamp: new Date() }));

// 404
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message });
});

const PORT = process.env.PORT || 5000;

// Seed Default User
const seedDefaultUser = async () => {
  const User = require('./models/User');
  const bcrypt = require('bcryptjs');
  try {
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      const passwordHash = await bcrypt.hash('Gate@2027', 10);
      await User.create({
        username: 'adarsh',
        passwordHash,
        name: 'Adarsh'
      });
      console.log('🌱 Seeded default user (adarsh)');
    }
  } catch (err) {
    console.error('Error seeding user:', err.message);
  }
};

// 3️⃣ Start server ONLY after DB connects
connectDB()
  .then(async () => {
    await seedDefaultUser();
    if (process.env.NODE_ENV !== 'production') {
      app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
      });
    }
  })
  .catch((err) => {
    console.error('❌ Failed to connect to DB:', err.message);
    if (process.env.NODE_ENV !== 'production') process.exit(1);
  });

// Required for Vercel Serverless Deployment
module.exports = app;
