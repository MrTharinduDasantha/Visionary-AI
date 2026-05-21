// Establishes a single shared connection to MongoDB Atlas via Mongoose.

import mongoose from "mongoose";

const connectMongoDB = async () => {
  try {
    // Mongoose 8+ handles useNewUrlParser / useUnifiedTopology automatically
    const conn = await mongoose.connect(process.env.MONGODB_URI);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);
    // Exit the process with failure — server cannot run without DB
    process.exit(1);
  }
};

export default connectMongoDB;
