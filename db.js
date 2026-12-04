
import mongoose from "mongoose";
import dns from "node:dns";

// Fix DNS resolution for MongoDB Atlas
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const MONGODB_URI =
    process.env.MONGO_URI ||
    "mongodb+srv://indiandeveloper25_db_user:xlO43KfkveW4r0dy@cluster1.ahtkkg6.mongodb.net/instagram-saas?retryWrites=true&w=majority&appName=Cluster1"
const connectDB = async () => {
    try {
        console.log("Checking MongoDB DNS resolution...");

        await mongoose.connect(MONGODB_URI, {
            serverSelectionTimeoutMS: 15000,
        });

        console.log("✅ MongoDB Connected Successfully");
    } catch (error) {
        console.error("❌ MongoDB Connection Failed:", {
            name: error.name,
            code: error.code,
            message: error.message,
        });

        throw error;
    }
};

export default connectDB;