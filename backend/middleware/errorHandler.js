function errorHandler(err, req, res, next) {
  console.error('[API Error]', err);

  if (err && err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({
      message: 'Duplicate record detected. This entry already exists in the database.',
      detail: err.sqlMessage,
    });
  }

  if (err && (err.code === 'ER_NO_REFERENCED_ROW_2' || err.code === 'ER_ROW_IS_REFERENCED_2')) {
    return res.status(400).json({
      message: 'Operation violates a database foreign key constraint (referenced record missing or in use).',
      detail: err.sqlMessage,
    });
  }

  if (err && (err.code === 'ER_DATA_TOO_LONG' || err.code === 'ER_CHECK_CONSTRAINT_VIOLATED')) {
    return res.status(400).json({
      message: 'Input value is invalid or exceeds the allowed column length.',
      detail: err.sqlMessage,
    });
  }

  if (err && err.code === 'ECONNREFUSED') {
    return res.status(503).json({
      message: `Cannot connect to local MySQL Server 8.0. Ensure MySQL is running on ${process.env.DB_HOST || 'localhost'}:${process.env.DB_PORT || 3307}.`,
    });
  }

  const statusCode = err.statusCode || 500;
  return res.status(statusCode).json({
    message: err.message || 'An unexpected server error occurred.',
  });
}

module.exports = errorHandler;
