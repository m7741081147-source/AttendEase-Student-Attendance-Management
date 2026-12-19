const express = require("express");
const router = express.Router();

const {
  createStudent,
  getStudents,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

const { body } = require("express-validator");

const studentValidators = [
  body("name").trim().isLength({ min: 2 }).withMessage("Name must be at least 2 characters"),
  body("rollNumber").trim().notEmpty().withMessage("Roll number is required"),
  body("email").trim().isEmail().withMessage("Enter a valid email address"),
  body("department").trim().notEmpty().withMessage("Department is required"),
  body("year").trim().notEmpty().withMessage("Year is required"),
  body("division").trim().notEmpty().withMessage("Division is required"),
];

// Add student
router.post("/", studentValidators, createStudent);

// Get all students
router.get("/", getStudents);

// Update student
router.put("/:id", studentValidators, updateStudent);

// Delete student
router.delete("/:id", deleteStudent);

module.exports = router;
