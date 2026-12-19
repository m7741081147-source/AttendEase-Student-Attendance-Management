const Student = require("../models/Student");
const Attendance = require("../models/Attendance");
const { body, validationResult } = require("express-validator");

// Add Student
const createStudent = async (req, res) => {
  try {
    const errors = validationResult(req.body);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "Please fill all required fields",
        details: errors.array().map((e) => e.msg),
      });
    }

    const { name, rollNumber, email, department, year, division } = req.body;

    const student = await Student.create({
      name,
      rollNumber,
      email,
      department,
      year,
      division,
    });

    res.status(201).json({
      message: "Student added successfully",
      student,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Roll number or email already exists",
      });
    }

    res.status(500).json({
      message: "Failed to add student",
    });
  }
};

// Get All Students
const getStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch students",
    });
  }
};

// Update Student
const updateStudent = async (req, res) => {
  try {
    const errors = validationResult(req.body);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "Invalid request body",
        details: errors.array().map((e) => e.msg),
      });
    }

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    res.status(200).json({
      message: "Student updated successfully",
      student,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Roll number or email already exists",
      });
    }

    res.status(500).json({
      message: "Failed to update student",
    });
  }
};

// Delete Student and Related Attendance
const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    await Attendance.deleteMany({
      student: student._id,
    });

    await Student.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Student and related attendance records deleted successfully",
    });
  } catch (error) {
    console.error("Delete student error:", error);

    res.status(500).json({
      message: "Failed to delete student",
    });
  }
};

// Export Controller Functions
module.exports = {
  createStudent,
  getStudents,
  updateStudent,
  deleteStudent,
};
