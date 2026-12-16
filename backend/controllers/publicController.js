const { pool } = require('../config/db');

async function getHealth(req, res, next) {
  try {
    await pool.query('SELECT 1 AS ok');
    return res.json({
      status: 'ok',
      database: 'connected',
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    return next(err);
  }
}

async function getDepartments(req, res, next) {
  try {
    const [rows] = await pool.query(
      `SELECT department_id, department_code, department_name, hod_name
       FROM departments
       ORDER BY department_name ASC`
    );
    return res.json({ departments: rows });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getHealth,
  getDepartments,
};
