const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3307),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD !== undefined ? process.env.DB_PASSWORD : '',
  database: process.env.DB_NAME || 'student_registration_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  dateStrings: true,
  allowPublicKeyRetrieval: true,
});

async function testConnection() {
  const connection = await pool.getConnection();
  try {
    await connection.ping();
    console.log(
      `Connected to standalone MySQL 8.0 database "${process.env.DB_NAME || 'student_registration_db'}" at ${process.env.DB_HOST || 'localhost'}:${process.env.DB_PORT || 3307}`
    );
  } finally {
    connection.release();
  }
}

module.exports = { pool, testConnection };
