const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const { testConnection } = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

const publicRoutes = require('./routes/publicRoutes');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const PORT = Number(process.env.PORT || 5000);
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

app.use(
  cors({
    origin: CORS_ORIGIN,
    credentials: true,
  })
);
app.use(express.json());

app.use('/api', publicRoutes);
app.use('/api/students', studentRoutes);

app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
});

app.use(errorHandler);

async function startServer() {
  try {
    await testConnection();
  } catch (err) {
    console.warn(
      'Warning: Could not connect to MySQL at startup. Verify MySQL is running and backend/.env credentials are correct.',
      err.message
    );
  }

  app.listen(PORT, () => {
    console.log(`Student Registration Backend running locally on http://localhost:${PORT}`);
  });
}

startServer();
