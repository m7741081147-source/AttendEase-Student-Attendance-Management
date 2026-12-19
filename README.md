
# AttendEase – Student Attendance Management System

## Project Overview

AttendEase is a MERN stack based Student Attendance Management System designed to simplify student record management and daily attendance tracking.

The application allows users to manage student information, mark attendance, update attendance records and generate attendance reports through a simple and user-friendly dashboard.

## Features

- Dashboard with attendance statistics.
- Add new student records.
- Edit existing student details.
- Delete student records.
- Mark students as Present, Absent or Late.
- Update previously marked attendance.
- View date-wise attendance reports.
- MongoDB database integration.
- Responsive user interface.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Axios
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- REST APIs

### Development Tools
- Visual Studio Code
- Git and GitHub
- MongoDB Atlas

## Project Structure

```text
StudentAttendanceManagement/
│
├── client/
│   ├── public/
│   └── src/
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
│
├── screenshots/
│   ├── dashboard.png
│   ├── students.png
│   ├── attendance.png
│   └── report.png
│
├── README.md
└── .gitignore
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/m7741081147-source/AttendEase-Student-Attendance-Management.git
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Install Backend Dependencies

Open another terminal:

```bash
cd server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the server folder.

Add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB value with your own connection string.

Never upload your actual `.env` file to GitHub.

### 5. Start the Backend

Inside the server folder:

```bash
npm run dev
```

### 6. Start the Frontend

Inside the client folder:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Database

MongoDB Atlas is used to store student information and attendance records.


## AI-Assisted Development

AI tools were used during development to support code understanding, debugging, implementation and documentation.

All generated suggestions were reviewed and tested during development.

## Code0 Extension Usage

The following are examples of Code0 extension activities completed during development:

1. Used Code0 to review the AttendEase project structure, backend APIs, form validations, MongoDB operations, and potential security issues. Reviewed the suggestions and checked the application during development.

2. Used Code0 to get suggestions for backend security improvements, including Helmet and CORS configuration. Reviewed the proposed changes and tested the backend after applying the updates.

3. Used Code0 to review attendance API error handling and suggest clearer error responses. Reviewed the suggestion and checked backend functionality during testing.

## Author

Developed as a MERN Stack Student Attendance Management System project.

## Screenshots

### Dashboard
![AttendEase Dashboard](screenshots/Dashboard.png)

### Student Management
![Student Management](screenshots/Student.png)

### Attendance Management
![Attendance Management](screenshots/Attendance.png)

### Attendance Report
![Attendance Report](screenshots/Report.png)

## Known Limitations

- User authentication and role-based access are not currently implemented.
- The application requires a running backend server and MongoDB connection.
- The application is designed for basic student attendance management and may require additional features for large-scale institutional use.