
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

require("node:dns").setServers(["8.8.8.8", "1.1.1.1"]);

// Import Routes
const authRouter = require("./routes/authRoutes");
const transactionRoutes = require("./routes/transactionRoutes");
const budgetRoutes = require("./routes/budgetRoutes");
const goalRoutes = require("./routes/goalRoutes");

// Import Database Connection
const connectdb = require("./config/db");

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/auth", authRouter);
app.use("/api/transactions", transactionRoutes);
app.use("/api/budgets", budgetRoutes);
app.use("/api/goal", goalRoutes);

// Server Port
const PORT = process.env.PORT || 9000;
// Start Server
const startServer = async () => {
  try {
    await connectdb();

   app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
