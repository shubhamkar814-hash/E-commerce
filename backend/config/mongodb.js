import mongoose from "mongoose";
import dns from "dns";

// Use Google Public DNS for SRV record resolution on Windows if default DNS blocks SRV queries
try {
  dns.setServers(['8.8.8.8', '8.8.4.4']);
} catch (e) {
  // Ignore if custom DNS setting is not permitted
}

const connectDB = async () => {
  try {
    mongoose.connection.on('connected', () => {
      console.log("⚡ MongoDB Database Connected Successfully to 'ecommarce'");
    });
    
    mongoose.connection.on('error', (err) => {
      console.error("❌ MongoDB Connection Error:", err.message);
    });

    const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/ecommarce";
    await mongoose.connect(uri);
  } catch (error) {
    console.error("❌ Mongoose connect exception:", error.message);
  }
};

export default connectDB;
