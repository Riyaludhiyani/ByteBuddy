import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./routers/authRoutes.js";
import chatRoutes from "./routers/chatRoutes.js";
import { authMiddleware } from "./middlewares/auth.js";

dotenv.config();

const app = express();

// CORS configuration
app.use(cors({
  origin: [
    'http://localhost:3000', 
    'http://127.0.0.1:3000',
    'https://bytebuddy.vercel.app', // Update with your actual Vercel URL
    process.env.FRONTEND_URL // Optional: set via env variable
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.log("❌ MongoDB connection error:", err));

// Auth routes
app.use("/api/auth", authRoutes);

// Chat routes
app.use("/api/chat", chatRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});