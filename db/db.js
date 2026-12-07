const mongoose = require('mongoose');
require('dotenv').config();

let connectionPromise;

const initializeDatabase = async () => {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (connectionPromise) return connectionPromise;

  const mongoUri = process.env.MONGODB;
  if (!mongoUri) {
    throw new Error('MONGODB environment variable is not configured');
  }

  connectionPromise = mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 10000,
    maxPoolSize: 10
  });

  try {
    await connectionPromise;
    return mongoose.connection;
  } finally {
    connectionPromise = null;
  }
};

module.exports = { initializeDatabase };
