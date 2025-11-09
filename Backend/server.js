// Backend/server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ✅ MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/collegeDB")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Schema and Model
const studentSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: String,
  dob: String,
  phone: String,
  course: String,
  year: String,
  address: String,
});

const Student = mongoose.model("Student", studentSchema);

// ✅ Route to handle registration form submission
app.post("/api/register", async (req, res) => {
  try {
    const formData = req.body;
    const newStudent = new Student(formData);
    await newStudent.save();
    res.status(201).json({ success: true, message: "Student registered successfully!" });
  } catch (error) {
    console.error("Error saving student:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ✅ Route to get all students (for admin)
app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: "Error fetching data" });
  }
});

// ✅ Server running
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
