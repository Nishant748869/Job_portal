import mongoose from "mongoose";

const connectDB = async () => {
    const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/jobportal";

    if (!MONGO_URI) {
        throw new Error("MONGO_URI is not defined. Add it to your .env file or use a local MongoDB instance.");
    }

    try {
        await mongoose.connect(MONGO_URI);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection error:", error);
        throw error;
    }
};

export default connectDB;