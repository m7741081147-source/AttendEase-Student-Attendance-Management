
import { useState, useEffect } from "react";
import API from "./api";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [editingStudentId, setEditingStudentId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    rollNumber: "",
    email: "",
    department: "",
    year: "",
    division: "",
  });

  // Attendance states
  const [attendanceDate, setAttendanceDate] = useState(
    new Date().toLocaleDateString("en-CA")
  );
  const [attendanceRecords, setAttendanceRecords] = useState({});
  const [attendanceMessage, setAttendanceMessage] = useState("");

  // Dashboard statistics
  const [todayStats, setTodayStats] = useState({
    present: 0,
    absent: 0,
    late: 0,
    rate: 0,
  });

  // Reports states
  const [reportDate, setReportDate] = useState(
    new Date().toLocaleDateString("en-CA")
  );
  const [reportRecords, setReportRecords] = useState([]);
  const [reportMessage, setReportMessage] = useState("");
  const [reportLoading, setReportLoading] = useState(false);

  // Fetch students
  const fetchStudents = async () => {
    try {
      const response = await API.get("/students");
      setStudents(response.data);
    } catch (error) {
      setMessage("Unable to fetch students.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch today's attendance statistics
  const fetchTodayStats = async () => {
    try {
      const today = new Date().toLocaleDateString("en-CA");
      const response = await API.get(`/attendance?date=${today}`);

      const records = response.data;

      const present = records.filter(
        (item) => item.status === "Present"
      ).length;

      const absent = records.filter(
        (item) => item.status === "Absent"
      ).length;

      const late = records.filter(
        (item) => item.status === "Late"
      ).length;

      const total = present + absent + late;

      setTodayStats({
        present,
        absent,
        late,
        rate:
          total > 0
            ? Math.round(((present + late) / total) * 100)
            : 0,
      });
    } catch (error) {
      console.error("Unable to fetch today's statistics:", error);
    }
  };

  // Load initial data
  useEffect(() => {
    fetchStudents();
    fetchTodayStats();
  }, []);

  // Fetch attendance for selected date
  const fetchAttendance = async () => {
    try {
      const response = await API.get(
        `/attendance?date=${attendanceDate}`
      );

      const records = {};

      response.data.forEach((item) => {
        if (item.student) {
          records[item.student._id] = item.status;
        }
      });

      setAttendanceRecords(records);
      setAttendanceMessage("");
    } catch (error) {
      setAttendanceMessage("Unable to load attendance.");
    }
  };

  // Load attendance when Attendance page or date changes
  useEffect(() => {
    if (activePage === "Attendance") {
      fetchAttendance();
    }
  }, [activePage, attendanceDate]);

  // Handle student form input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Reset student form
  const resetStudentForm = () => {
    setFormData({
      name: "",
      rollNumber: "",
      email: "",
      department: "",
      year: "",
      division: "",
    });

    setEditingStudentId(null);
  };

  // Add or Update Student
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      if (editingStudentId) {
        await API.put(`/students/${editingStudentId}`, formData);
        setMessage("Student updated successfully!");
      } else {
        await API.post("/students", formData);
        setMessage("Student added successfully!");
      }

      resetStudentForm();
      await fetchStudents();
      await fetchTodayStats();
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        (editingStudentId
          ? "Failed to update student."
          : "Failed to add student.")
      );
    }
  };

  // Edit Student
  const handleEdit = (student) => {
    setEditingStudentId(student._id);

    setFormData({
      name: student.name,
      rollNumber: student.rollNumber,
      email: student.email,
      department: student.department,
      year: student.year,
      division: student.division,
    });

    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete Student
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/students/${id}`);

      if (editingStudentId === id) {
        resetStudentForm();
      }

      setMessage("Student deleted successfully!");

      await fetchStudents();
      await fetchTodayStats();
    } catch (error) {
      setMessage("Failed to delete student.");
    }
  };

  // Change attendance status
  const handleAttendanceChange = (studentId, status) => {
    setAttendanceRecords((previous) => ({
      ...previous,
      [studentId]: status,
    }));
  };

  // Save attendance
  const saveAttendance = async () => {
    if (students.length === 0) {
      setAttendanceMessage("Please add students first.");
      return;
    }

    const incomplete = students.some(
      (student) => !attendanceRecords[student._id]
    );

    if (incomplete) {
      setAttendanceMessage(
        "Please select attendance status for every student."
      );
      return;
    }

    try {
      const records = students.map((student) => ({
        studentId: student._id,
        status: attendanceRecords[student._id],
      }));

      await API.post("/attendance", {
        date: attendanceDate,
        records,
      });

      await fetchAttendance();
      await fetchTodayStats();

      setAttendanceMessage("Attendance saved successfully!");
    } catch (error) {
      setAttendanceMessage(
        error.response?.data?.message ||
        "Failed to save attendance."
      );
    }
  };

  // Generate attendance report
  const fetchReport = async () => {
    if (!reportDate) {
      setReportMessage("Please select a date.");
      return;
    }

    try {
      setReportLoading(true);
      setReportMessage("");

      const response = await API.get(
        `/attendance?date=${reportDate}`
      );

      setReportRecords(response.data);
    } catch (error) {
      setReportRecords([]);
      setReportMessage("Unable to generate attendance report.");
    } finally {
      setReportLoading(false);
    }
  };

  // Report statistics
  const reportPresent = reportRecords.filter(
    (item) => item.status === "Present"
  ).length;

  const reportAbsent = reportRecords.filter(
    (item) => item.status === "Absent"
  ).length;

  const reportLate = reportRecords.filter(
    (item) => item.status === "Late"
  ).length;

  const menuItems = [
    "Dashboard",
    "Students",
    "Attendance",
    "Reports",
  ];

  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">AttendEase</h2>
        <p className="sidebar-subtitle">Student Management</p>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item}
              className={`nav-item ${
                activePage === item ? "active" : ""
              }`}
              onClick={() => {
                setActivePage(item);
                setMessage("");
                setAttendanceMessage("");
                setReportMessage("");
                setReportRecords([]);
              }}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          Student Attendance System
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <h1>{activePage}</h1>
            <p>Welcome to your attendance management system</p>
          </div>

          <div className="profile">
            <div className="profile-avatar">A</div>
            <span>Administrator</span>
          </div>
        </header>

        {/* Dashboard */}
        {activePage === "Dashboard" && (
          <section>
            <div className="welcome-section">
              <h2>Dashboard Overview</h2>
              <p>Manage students and track their attendance.</p>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <span>Total Students</span>
                <h2>{loading ? "..." : students.length}</h2>
                <p>Registered students</p>
              </div>

              <div className="stat-card">
                <span>Present Today</span>
                <h2>{todayStats.present}</h2>
                <p>Students present</p>
              </div>

              <div className="stat-card">
                <span>Absent Today</span>
                <h2>{todayStats.absent}</h2>
                <p>Students absent</p>
              </div>

              <div className="stat-card">
                <span>Attendance Rate</span>
                <h2>{todayStats.rate}%</h2>
                <p>Today's attendance</p>
              </div>
            </div>

            <div className="content-card">
              <h2>Quick Actions</h2>

              <div className="quick-actions">
                <button onClick={() => setActivePage("Students")}>
                  + Add Student
                </button>

                <button onClick={() => setActivePage("Attendance")}>
                  Mark Attendance
                </button>

                <button onClick={() => setActivePage("Reports")}>
                  View Reports
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Students Page */}
        {activePage === "Students" && (
          <section>
            <div className="content-card">
              <h2>
                {editingStudentId ? "Edit Student Details" : "Add New Student"}
              </h2>

              <form onSubmit={handleSubmit} className="student-form">
                <input
                  type="text"
                  name="name"
                  placeholder="Student Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

                <input
                  type="text"
                  name="rollNumber"
                  placeholder="Roll Number"
                  value={formData.rollNumber}
                  onChange={handleChange}
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

                <input
                  type="text"
                  name="department"
                  placeholder="Department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                />

                <select
                  name="year"
                  value={formData.year}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Year</option>
                  <option value="First Year">First Year</option>
                  <option value="Second Year">Second Year</option>
                  <option value="Third Year">Third Year</option>
                  <option value="Fourth Year">Fourth Year</option>
                </select>

                <input
                  type="text"
                  name="division"
                  placeholder="Division (A, B, etc.)"
                  value={formData.division}
                  onChange={handleChange}
                  required
                />

                <button type="submit">
                  {editingStudentId ? "Update Student" : "Add Student"}
                </button>

                {editingStudentId && (
                  <button
                    type="button"
                    onClick={() => {
                      resetStudentForm();
                      setMessage("");
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
              </form>

              {message && <p className="message">{message}</p>}
            </div>

            {/* Student List */}
            <div className="content-card student-list">
              <h2>Registered Students ({students.length})</h2>

              {loading ? (
                <p>Loading students...</p>
              ) : students.length === 0 ? (
                <p>No students registered yet.</p>
              ) : (
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Roll Number</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Year</th>
                        <th>Division</th>
                        <th>Action</th>
                      </tr>
                    </thead>

                    <tbody>
                      {students.map((student) => (
                        <tr key={student._id}>
                          <td>{student.name}</td>
                          <td>{student.rollNumber}</td>
                          <td>{student.email}</td>
                          <td>{student.department}</td>
                          <td>{student.year}</td>
                          <td>{student.division}</td>

                          <td>
                            <button
                              type="button"
                              className="edit-btn"
                              onClick={() => handleEdit(student)}
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              className="delete-btn"
                              onClick={() => handleDelete(student._id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Attendance Page */}
        {activePage === "Attendance" && (
          <section>
            <div className="content-card">
              <h2>Mark Student Attendance</h2>

              <div className="date-selector">
                <label>Select Date: </label>

                <input
                  type="date"
                  value={attendanceDate}
                  onChange={(e) => setAttendanceDate(e.target.value)}
                />
              </div>

              {students.length === 0 ? (
                <p>Please register students before marking attendance.</p>
              ) : (
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Student Name</th>
                        <th>Roll Number</th>
                        <th>Department</th>
                        <th>Attendance Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {students.map((student) => (
                        <tr key={student._id}>
                          <td>{student.name}</td>
                          <td>{student.rollNumber}</td>
                          <td>{student.department}</td>

                          <td>
                            <select
                              value={
                                attendanceRecords[student._id] || ""
                              }
                              onChange={(e) =>
                                handleAttendanceChange(
                                  student._id,
                                  e.target.value
                                )
                              }
                            >
                              <option value="">Select Status</option>
                              <option value="Present">Present</option>
                              <option value="Absent">Absent</option>
                              <option value="Late">Late</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <button
                className="save-attendance-btn"
                onClick={saveAttendance}
                disabled={students.length === 0}
              >
                Save Attendance
              </button>

              {attendanceMessage && (
                <p className="message">{attendanceMessage}</p>
              )}
            </div>
          </section>
        )}

        {/* Reports Page */}
        {activePage === "Reports" && (
          <section>
            <div className="content-card">
              <h2>Attendance Reports</h2>
              <p>View student attendance records for a selected date.</p>

              <div className="date-selector">
                <label>Select Report Date: </label>

                <input
                  type="date"
                  value={reportDate}
                  onChange={(e) => {
                    setReportDate(e.target.value);
                    setReportRecords([]);
                    setReportMessage("");
                  }}
                />

                <button
                  className="save-attendance-btn"
                  onClick={fetchReport}
                  disabled={reportLoading}
                >
                  {reportLoading ? "Generating..." : "Generate Report"}
                </button>
              </div>

              {reportMessage && (
                <p className="message">{reportMessage}</p>
              )}

              <div className="report-summary">
                <div className="stat-card">
                  <span>Total Marked</span>
                  <h2>{reportRecords.length}</h2>
                  <p>Attendance records</p>
                </div>

                <div className="stat-card">
                  <span>Present</span>
                  <h2>{reportPresent}</h2>
                  <p>Students present</p>
                </div>

                <div className="stat-card">
                  <span>Absent</span>
                  <h2>{reportAbsent}</h2>
                  <p>Students absent</p>
                </div>

                <div className="stat-card">
                  <span>Late</span>
                  <h2>{reportLate}</h2>
                  <p>Students late</p>
                </div>
              </div>

              <h3 className="report-heading">
                Student Attendance Details
              </h3>

              {reportLoading ? (
                <p>Loading report...</p>
              ) : reportRecords.length === 0 ? (
                <p>No attendance records found for this date.</p>
              ) : (
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Student Name</th>
                        <th>Roll Number</th>
                        <th>Department</th>
                        <th>Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {reportRecords.map((record) => (
                        <tr key={record._id}>
                          <td>
                            {record.student?.name || "Deleted Student"}
                          </td>
                          <td>
                            {record.student?.rollNumber || "-"}
                          </td>
                          <td>
                            {record.student?.department || "-"}
                          </td>
                          <td>{record.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        )}

      </main>
    </div>
  );
}

export default App;
