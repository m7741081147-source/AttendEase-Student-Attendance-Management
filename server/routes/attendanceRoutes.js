
const express = require("express");
const router = express.Router();

const {
  markAttendance,
  getAttendanceByDate,
} = require("../controllers/attendanceController");

// Mark attendance
router.post("/", markAttendance);

// Get attendance by date
router.get("/", getAttendanceByDate);

module.exports = router;
