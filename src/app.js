
import express from "express";
import cors from "cors";
import helmet from "helmet";
import connectDB from "../db.js";

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());




connectDB()

// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Node.js Express server is runfsdfning!  v1.0.0",
    });
});

// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        status: "healthy",
        uptime: process.uptime(),
    });
});

// Dummy users API
app.get("/api/users", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Dummy users API workingg",
        users: [],
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    });
});

export default app;
