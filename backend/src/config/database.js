import mongoose from 'mongoose';
import config from './index.js';

let isConnected = false;

export const connectDB = async () => {
  if (isConnected) {
    console.log('ℹ️ MongoDB already connected');
    return;
  }

  try {
    const conn = await mongoose.connect(config.mongo.uri, config.mongo.options);
    isConnected = true;
    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

export const disconnectDB = async () => {
  if (!isConnected) return;
  
  try {
    await mongoose.disconnect();
    isConnected = false;
    console.log('ℹ️ MongoDB disconnected');
  } catch (error) {
    console.error(`❌ MongoDB disconnect error: ${error.message}`);
  }
};

mongoose.connection.on('error', (err) => {
  console.error(`❌ MongoDB error: ${err.message}`);
});

mongoose.connection.on('disconnected', () => {
  isConnected = false;
  console.log('⚠️ MongoDB disconnected');
});

export default { connectDB, disconnectDB };
