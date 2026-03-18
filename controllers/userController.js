const Student = require("../models/StudentModel");
const pool = require("../config/db");

// Create Student
const registerStudent = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({ message: "Request body is missing" });
    }

    const { name, email, age } = req.body;

    if (!name || !email || !age) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Call model function ✅
    const newStudent = await Student.createStudent(name, email, age);

    res.status(201).json({
      message: "Student created successfully",
      student: newStudent,
    });
  } catch (error) {
    console.error(error);

    if (error.code === "23505") {
      return res.status(400).json({ message: "Email already exists" });
    }

    res.status(500).json({ message: "Server error" });
  }
};

// Get All Students
const getAllStudent = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM students");

    res.status(200).json({
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.error("Error fetching students:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const getAllStudentsController = async (req, res) => {
  try {
    // Get query params
    let { page = 1, limit = 5 } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    const offset = (page - 1) * limit;

    // Fetch data
    const students = await Student.getAllStudents(limit, offset);

    // Total count (important 🔥)
    const totalResult = await Student.getStudentsCount();
    const total = parseInt(totalResult.count);

    res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: students,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching students",
      error: error.message,
    });
  }
};
const getStudentByIdController = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await Student.getStudentById(id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const updateStudentController = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await Student.updateStudent(id, req.body);

    if (!updated) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteStudentController = async (req, res) => {
  try {
    const { id } = req.params;

    await Student.deleteStudent(id);

    res.json({ success: true, message: "Student deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
module.exports = {
  registerStudent,
  getAllStudent,
  getAllStudentsController,
  getStudentByIdController,
  updateStudentController,
  deleteStudentController,
};
