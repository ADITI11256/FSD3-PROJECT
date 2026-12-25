import mongoose from "mongoose";
import dns from "node:dns";

const connectDB = async () => {
  try {
    dns.setServers(["8.8.8.8", "8.8.4.4"]);

    const uri = process.env.MONGODB_URI;

    if (!uri) {
      throw new Error("MONGODB_URI is missing");
    }

    await mongoose.connect(uri);

    console.log("MongoDB Connected Successfully!");
  } catch (error) {
    console.log("MongoDB connection failed:", error.message);
    throw error;
  }
};

export default connectDB;
