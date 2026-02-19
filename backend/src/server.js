const express = require("express");

const app = express();

// Middleware
app.use(express.json());

// Basic Route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Sample API Route
app.get("/api", (req, res) => {
  res.json({
    message: "Hello from API",
    status: "Success"
  });
});

// Set Port
const PORT = process.env.PORT || 5000;

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
