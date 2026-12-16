import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import RegisterStudentPage from './pages/RegisterStudentPage';
import StudentRecordsPage from './pages/StudentRecordsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="pb-5">
        <Routes>
          <Route path="/" element={<RegisterStudentPage />} />
          <Route path="/records" element={<StudentRecordsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
