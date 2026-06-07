const mongoose = require('mongoose');

let isConnected = false;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      bufferCommands: false, // Don't hang queries if disconnected
    });
    isConnected = true;
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    isConnected = false;
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.error('');
    console.error('💡 Troubleshooting tips:');
    console.error('   1. Go to MongoDB Atlas → Network Access → Add IP Address');
    console.error('   2. Click "Allow Access from Anywhere" (0.0.0.0/0)');
    console.error('   3. Make sure your MONGO_URI in .env is correct');
    console.error('   4. Check that your database user password is correct');
    console.error('');
    console.error('⚠️  Server will start but database operations will fail.');
    console.error('   Fix your MongoDB connection and restart the server.');
  }

  mongoose.connection.on('error', (err) => {
    console.error(`❌ MongoDB Error: ${err.message}`);
  });

  mongoose.connection.on('connected', () => {
    isConnected = true;
  });

  mongoose.connection.on('disconnected', () => {
    isConnected = false;
    console.warn('⚠️ MongoDB Disconnected');
  });
};

const getConnectionStatus = () => isConnected;

module.exports = connectDB;
module.exports.getConnectionStatus = getConnectionStatus;
