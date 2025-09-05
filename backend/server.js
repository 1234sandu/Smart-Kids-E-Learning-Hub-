const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// Import routes
const kidRoutes = require("./routes/kidRoutes");

// Import AI model to initialize it
const aiModel = require("./ai/aiModel");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json({ limit: "5mb" })); // Limit JSON payload size
app.use(express.urlencoded({ extended: true, limit: "5mb" }));

// MongoDB connection
const MONGODB_URI =
  process.env.MONGODB_URI ||
  "mongodb+srv://sampel:Sample1*@cluster0.utkcdrs.mongodb.net/AIKidsLearning?retryWrites=true&w=majority";

mongoose
  .connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ Connected to MongoDB");

    // Test the AI model once connected (but simplified for performance)
    console.log("🧠 AI model ready!");
    // aiModel.testModel(); // Commented out to reduce startup time
  })
  .catch((error) => {
    console.error("❌ MongoDB connection error:", error);
    process.exit(1);
  });

// Routes
app.use("/api", kidRoutes);

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    message: "AI Kids Learning Backend is running!",
    timestamp: new Date().toISOString(),
  });
});

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to AI Kids Learning Platform API",
    version: "1.0.0",
    endpoints: {
      health: "/health",
      registerKid: "POST /api/kids",
      getDashboard: "GET /api/kids/:id/dashboard",
      getAllKids: "GET /api/kids",
    },
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error("Global error handler:", error);
  res.status(500).json({
    error: "Something went wrong!",
    details: error.message,
  });
});

// Handle 404 routes
app.use("*", (req, res) => {
  res.status(404).json({
    error: "Route not found",
    path: req.originalUrl,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📱 API available at: http://localhost:${PORT}`);
  console.log(`💊 Health check: http://localhost:${PORT}/health`);
});

module.exports = app;
