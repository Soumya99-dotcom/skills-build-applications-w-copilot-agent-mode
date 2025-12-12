import "dotenv/config";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import workoutRoutes from "./routes/workouts";
import studentRoutes from "./routes/students";
import authRoutes from "./routes/auth";
import { errorHandler } from "./middleware/errorHandler";
import { validate } from "./middleware/validate";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(validate);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/workouts", workoutRoutes);
app.use("/api/students", studentRoutes);

// Error handling
app.use(errorHandler);

// Environment variables
const PORT = process.env.PORT || 8003;
const DATABASE_URL =
  process.env.DATABASE_URL || "mongodb://localhost:27017/octofit";

console.log(`Database URL: ${DATABASE_URL}`);

export default app;
