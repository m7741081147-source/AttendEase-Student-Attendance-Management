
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
│       ├── App.jsx
│       ├── App.css
│       ├── api.js
│       ├── index.css
│       └── main.jsx
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── server.js
│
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

## Screenshots

Screenshots of the application will be added here.

## AI-Assisted Development

AI tools were used during development to support code understanding, debugging, implementation and documentation.

All generated suggestions were reviewed and tested during development.

## Code0 Extension Usage

The following section will document genuine Code0 extension activities completed during development:

1. [Add actual task and outcome]
2. [Add actual task and outcome]
3. [Add actual task and outcome]

## Author

Developed as a MERN Stack Student Attendance Management System project.
