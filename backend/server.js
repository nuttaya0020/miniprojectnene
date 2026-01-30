const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

/* =======================
   Middleware
======================= */
app.use(cors({
  origin: '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

/* =======================
   MongoDB Connection
======================= */
// ถ้ามี MONGODB_URI ใน .env จะใช้ของ .env
// ถ้าไม่มี จะใช้ค่า default ด้านล่าง
const mongodbUri =
  process.env.MONGODB_URI ||
  'mongodb://loeitech_admin:G7%23u4sK!8zWb@202.29.231.188:27018/cake_store?authSource=admin';

console.log('🔗 Attempting to connect to MongoDB...');
console.log('📍 URI:', mongodbUri);

mongoose.set('strictQuery', true);

mongoose.connect(mongodbUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000,
  connectTimeoutMS: 10000,
})
.then(() => {
  console.log('✅ MongoDB connected successfully');
  // ✅ จุดที่แก้แล้ว
  console.log('📦 Database:', mongoose.connection.db.databaseName);
})
.catch((err) => {
  console.error('❌ MongoDB connection failed!');
  console.error('Error:', err.message);
});

/* =======================
   Mongoose Events
======================= */
mongoose.connection.on('connected', () => {
  console.log('✅ Mongoose connected');
});

mongoose.connection.on('disconnected', () => {
  console.log('❌ Mongoose disconnected');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ Mongoose error:', err.message);
});

/* =======================
   Routes
======================= */
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));

/* =======================
   Health Check
======================= */
app.get('/api/health', (req, res) => {
  res.status(200).json({
    message: '🍪 Bakery Shop API is running!',
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString()
  });
});

/* =======================
   Root
======================= */
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Bakery Shop Management System',
    version: '1.0.0',
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    endpoints: {
      health: '/api/health',
      auth: '/api/auth',
      users: '/api/users',
      products: '/api/products',
      orders: '/api/orders'
    }
  });
});

/* =======================
   Error Handling
======================= */
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.stack);
  res.status(500).json({
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development'
      ? err.message
      : 'Something went wrong'
  });
});

/* =======================
   404
======================= */
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

/* =======================
   Start Server
======================= */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`\n📝 Available Endpoints:`);

  console.log(`\n   Auth:`);
  console.log(`   POST   /api/auth/register`);
  console.log(`   POST   /api/auth/login`);

  console.log(`\n   Users:`);
  console.log(`   GET    /api/users/:userId`);
  console.log(`   PUT    /api/users/:userId`);
  console.log(`   DELETE /api/users/:userId`);

  console.log(`\n   Products:`);
  console.log(`   GET    /api/products`);
  console.log(`   POST   /api/products`);
  console.log(`   GET    /api/products/:productId`);
  console.log(`   PUT    /api/products/:productId`);
  console.log(`   DELETE /api/products/:productId`);
  console.log(`   GET    /api/products/search/:query`);

  console.log(`\n   Orders:`);
  console.log(`   GET    /api/orders`);
  console.log(`   POST   /api/orders`);
  console.log(`   GET    /api/orders/:orderId`);
  console.log(`   PUT    /api/orders/:orderId`);
  console.log(`   PUT    /api/orders/:orderId/status`);
  console.log(`   DELETE /api/orders/:orderId`);
  console.log(`   GET    /api/orders/status/:status`);

  console.log(`\n   Health: GET /api/health\n`);
});
