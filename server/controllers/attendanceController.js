
const Attendance = require("../models/Attendance");
const Student = require("../models/Student");

// Mark attendance for students
exports.markAttendance = async (req, res) => {
  try {
    const { date, records } = req.body;

    if (!date || !Array.isArray(records) || records.length === 0) {
      return res.status(400).json({
        message: "Date and attendance records are required",
      });
    }

    const attendanceDate = new Date(date);

    if (Number.isNaN(attendanceDate.getTime())) {
      return res.status(400).json({
        message: "Invalid date",
      });
    }

    const operations = [];

    for (const record of records) {
      const { studentId, status, remarks = "" } = record;

      if (!studentId || !["Present", "Absent", "Late"].includes(status)) {
        return res.status(400).json({
          message: "Each record needs a valid student ID and status",
        });
      }

      const studentExists = await Student.findById(studentId);

      if (!studentExists) {
        return res.status(404).json({
          message: `Student not found: ${studentId}`,
        });
      }

      operations.push({
        updateOne: {
          filter: {
            student: studentId,
            date: attendanceDate,
          },
          update: {
            $set: { status, remarks },
          },
          upsert: true,
        },
      });
    }

    await Attendance.bulkWrite(operations);

    res.status(200).json({
      message: "Attendance saved successfully",
    });
  } catch (error) {
    console.error("Mark attendance error:", error);

    res.status(500).json({
      message: "Failed to save attendance",
      error: process.env.NODE_ENV === "production" ? undefined : error.message,
    });
  }
};

// Get attendance for a particular date
exports.getAttendanceByDate = async (req, res) => {
  try {
    const { date } = req.query;

    if (!date || Number.isNaN(new Date(date).getTime())) {
      return res.status(400).json({
        message: "A valid date is required",
      });
    }

    const start = new Date(date);
    start.setHours(0, 0, 0, 0);

    const end = new Date(start);
    end.setDate(end.getDate() + 1);

    const attendance = await Attendance.find({
      date: { $gte: start, $lt: end },
    }).populate("student", "name rollNumber department");

    res.status(200).json(attendance);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch attendance",
    });
  }
};
