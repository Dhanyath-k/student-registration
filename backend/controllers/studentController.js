const { pool } = require('../config/db');

function parseStudentId(rawId) {
  const id = Number(rawId);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function validateStudentPayload(body) {
  const safeBody = body || {};
  const rollNumber = safeBody.roll_number !== undefined ? String(safeBody.roll_number).trim().toUpperCase() : '';
  const fullName = safeBody.full_name !== undefined ? String(safeBody.full_name).trim() : '';
  const cleanEmail = safeBody.email !== undefined ? String(safeBody.email).trim().toLowerCase() : '';
  const phone = safeBody.phone !== undefined ? String(safeBody.phone).trim() : '';
  const department = safeBody.department !== undefined ? String(safeBody.department).trim() : '';
  const semRaw = safeBody.semester;

  if (!rollNumber || !fullName || !cleanEmail || !phone || !department || semRaw === undefined || semRaw === null || semRaw === '') {
    return {
      error: 'All 6 fields (Roll Number, Full Name, Email, Phone Number, Department, Semester) are required.',
    };
  }

  if (rollNumber.length > 30) {
    return { error: 'Roll Number must be 30 characters or fewer.' };
  }

  if (fullName.length > 100) {
    return { error: 'Full Name must be 100 characters or fewer.' };
  }

  if (cleanEmail.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return { error: 'Please enter a valid email address.' };
  }

  if (phone.length > 20) {
    return { error: 'Phone Number must be 20 characters or fewer.' };
  }

  const semNum = Number(semRaw);
  if (!Number.isInteger(semNum) || semNum < 1 || semNum > 8) {
    return { error: 'Semester must be a number between 1 and 8.' };
  }

  return {
    data: {
      roll_number: rollNumber,
      full_name: fullName,
      email: cleanEmail,
      phone,
      department,
      semester: semNum,
    },
  };
}

// GET /api/students?search=&department=&semester=
async function getStudents(req, res, next) {
  try {
    const { search, department, semester } = req.query;
    const conditions = [];
    const params = [];

    if (search && search.trim()) {
      const term = `%${search.trim()}%`;
      conditions.push('(roll_number LIKE ? OR full_name LIKE ?)');
      params.push(term, term);
    }

    if (department && department !== 'All') {
      conditions.push('department = ?');
      params.push(department.trim());
    }

    if (semester && semester !== 'All') {
      const semNum = Number(semester);
      if (!Number.isInteger(semNum) || semNum < 1 || semNum > 8) {
        return res.status(400).json({ message: 'Semester filter must be a number between 1 and 8.' });
      }
      conditions.push('semester = ?');
      params.push(semNum);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const [rows] = await pool.query(
      `SELECT student_id, roll_number, full_name, email, phone, department, semester
       FROM students
       ${whereClause}
       ORDER BY student_id ASC`,
      params
    );

    return res.json({ students: rows });
  } catch (err) {
    return next(err);
  }
}

// GET /api/students/:id
async function getStudentById(req, res, next) {
  try {
    const id = parseStudentId(req.params.id);
    if (!id) {
      return res.status(400).json({ message: 'Invalid student ID.' });
    }

    const [rows] = await pool.query(
      `SELECT student_id, roll_number, full_name, email, phone, department, semester
       FROM students
       WHERE student_id = ?`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Student record not found.' });
    }

    return res.json({ student: rows[0] });
  } catch (err) {
    return next(err);
  }
}

// POST /api/students
async function createStudent(req, res, next) {
  try {
    const { error, data } = validateStudentPayload(req.body);
    if (error) {
      return res.status(400).json({ message: error });
    }

    const [deptRows] = await pool.query(
      'SELECT department_name FROM departments WHERE department_name = ?',
      [data.department]
    );
    if (deptRows.length === 0) {
      return res.status(400).json({ message: 'Selected department does not exist.' });
    }

    const [existing] = await pool.query(
      'SELECT student_id FROM students WHERE roll_number = ? OR email = ?',
      [data.roll_number, data.email]
    );
    if (existing.length > 0) {
      return res.status(409).json({
        message: 'A student with this Roll Number or Email already exists.',
      });
    }

    const [result] = await pool.query(
      `INSERT INTO students (roll_number, full_name, email, phone, department, semester)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        data.roll_number,
        data.full_name,
        data.email,
        data.phone,
        data.department,
        data.semester,
      ]
    );

    const [created] = await pool.query(
      `SELECT student_id, roll_number, full_name, email, phone, department, semester
       FROM students
       WHERE student_id = ?`,
      [result.insertId]
    );

    return res.status(201).json({
      message: 'Student registered successfully.',
      student: created[0],
    });
  } catch (err) {
    return next(err);
  }
}

// PUT /api/students/:id
async function updateStudent(req, res, next) {
  try {
    const id = parseStudentId(req.params.id);
    if (!id) {
      return res.status(400).json({ message: 'Invalid student ID.' });
    }

    const [existingRows] = await pool.query(
      'SELECT student_id FROM students WHERE student_id = ?',
      [id]
    );
    if (existingRows.length === 0) {
      return res.status(404).json({ message: 'Student record not found.' });
    }

    const { error, data } = validateStudentPayload(req.body);
    if (error) {
      return res.status(400).json({ message: error });
    }

    const [deptRows] = await pool.query(
      'SELECT department_name FROM departments WHERE department_name = ?',
      [data.department]
    );
    if (deptRows.length === 0) {
      return res.status(400).json({ message: 'Selected department does not exist.' });
    }

    const [conflicts] = await pool.query(
      'SELECT student_id FROM students WHERE (roll_number = ? OR email = ?) AND student_id <> ?',
      [data.roll_number, data.email, id]
    );
    if (conflicts.length > 0) {
      return res.status(409).json({
        message: 'Another student already uses this Roll Number or Email.',
      });
    }

    const [result] = await pool.query(
      `UPDATE students
       SET roll_number = ?, full_name = ?, email = ?, phone = ?, department = ?, semester = ?
       WHERE student_id = ?`,
      [
        data.roll_number,
        data.full_name,
        data.email,
        data.phone,
        data.department,
        data.semester,
        id,
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Student record not found.' });
    }

    const [updated] = await pool.query(
      `SELECT student_id, roll_number, full_name, email, phone, department, semester
       FROM students
       WHERE student_id = ?`,
      [id]
    );

    return res.json({
      message: 'Student updated successfully.',
      student: updated[0],
    });
  } catch (err) {
    return next(err);
  }
}

// DELETE /api/students/:id
async function deleteStudent(req, res, next) {
  try {
    const id = parseStudentId(req.params.id);
    if (!id) {
      return res.status(400).json({ message: 'Invalid student ID.' });
    }

    const [existing] = await pool.query(
      'SELECT student_id, roll_number, full_name FROM students WHERE student_id = ?',
      [id]
    );

    if (existing.length === 0) {
      return res.status(404).json({ message: 'Student record not found.' });
    }

    await pool.query('DELETE FROM students WHERE student_id = ?', [id]);

    return res.json({
      message: `Student "${existing[0].full_name}" (${existing[0].roll_number}) deleted successfully.`,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};
