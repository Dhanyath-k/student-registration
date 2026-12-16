# Student Registration Management System (Local DBMS Project)

A clean, 100% local **Student Registration Management System** built for a college DBMS demonstration using **React.js**, **Node.js + Express.js**, **Standalone MySQL Server 8.0 (`mysql2`)**, and **Bootstrap 5**.

---

## Core Features

- **Student Registration Form:** Register students directly into MySQL using 6 fields (`Roll Number`, `Full Name`, `Email`, `Phone Number`, `Department`, `Semester`).
- **Student Records Table:** Displays `Student ID`, `Roll Number`, `Full Name`, `Email`, `Phone`, `Department`, and `Semester` from MySQL.
- **View, Edit, Delete & Search:**
  - View individual student details (`SELECT ... WHERE student_id = ?`).
  - Edit any student record (`UPDATE students SET ... WHERE student_id = ?`).
  - Delete student records with confirmation (`DELETE FROM students WHERE student_id = ?`).
  - Search students by Roll Number or Full Name (`SELECT ... WHERE roll_number LIKE ? OR full_name LIKE ?`).
- **Duplicate Protection:** Prevents duplicate Roll Numbers and Email addresses at both the API and MySQL (`UNIQUE`) levels.

---

## Database Schema (`student_registration_db` on `localhost:3307`)

1. **`departments`** — Lookup table (`department_id`, `department_code`, `department_name`, `hod_name`).
2. **`students`** — Core 7-column table:
   - `student_id` (`INT`, `AUTO_INCREMENT`, `PRIMARY KEY`)
   - `roll_number` (`VARCHAR(30)`, `UNIQUE`, `NOT NULL`)
   - `full_name` (`VARCHAR(100)`, `NOT NULL`)
   - `email` (`VARCHAR(120)`, `UNIQUE`, `NOT NULL`)
   - `phone` (`VARCHAR(20)`, `NOT NULL`)
   - `department` (`VARCHAR(100)`, `NOT NULL`, `FOREIGN KEY` -> `departments(department_name)`)
   - `semester` (`INT`, `NOT NULL`, `CHECK (semester BETWEEN 1 AND 8)`)

---

## Running Locally

1. **Ensure MySQL Server 8.0 (`MySQL80`) is running on `localhost:3307`**.
2. **Import schema (only for fresh setup):**
   ```powershell
   & "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -h localhost -P 3307 -u root -p < database.sql
   ```
3. **Configure `backend/.env`:**
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_PORT=3307
   DB_NAME=student_registration_db
   DB_USER=your_mysql_username
   DB_PASSWORD=your_mysql_password
   CORS_ORIGIN=http://localhost:5173
   ```
4. **Start Backend (`http://localhost:5000`) & Frontend (`http://localhost:5173`):**
   ```powershell
   # Terminal 1
   cd backend
   npm run dev

   # Terminal 2
   cd frontend
   npm run dev
   ```
5. Open **`http://localhost:5173`** in your browser.
