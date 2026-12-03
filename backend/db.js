const mongoose = require("mongoose");

let cachedConnection = null;

const connectToMongo = async () => {
  if (cachedConnection && mongoose.connection.readyState === 1) {
    return cachedConnection;
  }

  if (mongoose.connection.readyState === 2) {
    // Connecting - wait for it
    await new Promise((resolve) => setTimeout(resolve, 100));
    return connectToMongo();
  }

  try {
    cachedConnection = await mongoose.connect(process.env.MONGOURI, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    console.log("Connected to Mongo Successfully");
    return cachedConnection;
  } catch (err) {
    console.error("MongoDB connection error:", err);
    cachedConnection = null;
    throw err;
  }
};

module.exports = { connectToMongo };