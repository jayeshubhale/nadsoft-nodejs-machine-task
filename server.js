// ================================
//  Node.js Starter Boilerplate
// ================================

const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");
const colors = require("colors");
const multer = require("multer");
const path = require("path");
const cors = require("cors");

const { createStudentsTable } = require("./models/StudentModel");
const userRoutes = require("./routes/userRoutes");

// Load environment variables from .env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4500;

// ================================
//  Middleware
// ================================
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse form-urlencoded
// app.use(cors()); // Enable CORS
app.use(
  cors({
    origin: "*",
  })
);
app.use(morgan("dev")); // Logging
app.use("/uploads", express.static(path.join(__dirname, "uploads"))); // Static files

// ================================
//  Multer Setup (File Uploads)
// ================================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // Save files inside uploads/ folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // Unique filename
  },
});
const upload = multer({ storage });

// Example: File Upload + Text Fields
app.post("/upload", upload.single("file"), (req, res) => {
  const { name, email } = req.body; // form fields
  const file = req.file;

  res.json({
    success: true,
    message: "Form submitted successfully 🚀",
    data: { name, email, file },
  });
});

// ================================
//  Routes
// ================================
app.get("/", (req, res) => {
  res.send("✅ Server is running successfully with PostgreSQL 🚀".green.bold);
});

app.use("/", userRoutes);
createStudentsTable();
// ================================
//  Start Server
// ================================
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`.cyan.bold);
});
