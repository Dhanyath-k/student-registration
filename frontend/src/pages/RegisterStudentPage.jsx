import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api/client';

export default function RegisterStudentPage() {
  const [departments, setDepartments] = useState([]);
  const [dbStatus, setDbStatus] = useState({ ok: false, text: 'Checking MySQL connection...' });
  const [form, setForm] = useState({
    roll_number: '',
    full_name: '',
    email: '',
    phone: '',
    department: '',
    semester: '1',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    let mounted = true;
    async function loadInitialData() {
      try {
        const [health, deptData] = await Promise.all([
          apiRequest('/health'),
          apiRequest('/departments'),
        ]);
        if (!mounted) return;
        setDbStatus({
          ok: health.database === 'connected',
          text: 'Connected to MySQL 8.0 (student_registration_db)',
        });
        const list = deptData.departments || [];
        setDepartments(list);
        if (list.length > 0) {
          setForm((prev) => ({
            ...prev,
            department: prev.department || list[0].department_name,
          }));
        }
      } catch (err) {
        if (!mounted) return;
        setDbStatus({
          ok: false,
          text: err.message || 'Backend / MySQL unreachable on localhost:5000',
        });
      }
    }
    loadInitialData();
    return () => {
      mounted = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);
    try {
      const data = await apiRequest('/students', {
        method: 'POST',
        body: JSON.stringify({
          ...form,
          semester: Number(form.semester),
        }),
      });
      setSuccess(
        `Student "${data.student.full_name}" (${data.student.roll_number}) registered in MySQL (Student ID: ${data.student.student_id}).`
      );
      setForm((prev) => ({
        roll_number: '',
        full_name: '',
        email: '',
        phone: '',
        department: departments[0] ? departments[0].department_name : prev.department,
        semester: '1',
      }));
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-4 py-lg-5">
      <div className="row g-4 align-items-stretch">
        <div className="col-lg-5 d-flex flex-column">
          <div className="auth-hero p-4 p-lg-5 h-100 d-flex flex-column justify-content-between">
            <div>
              <span className="badge bg-white text-primary fw-semibold mb-3 px-3 py-2">
                <i className="bi bi-database-fill-check me-1"></i>College DBMS Project
              </span>
              <h2 className="fw-bold mb-3">Student Registration Portal</h2>
              <p className="text-white-50 mb-4">
                Register students directly into standalone MySQL Server 8.0 and manage records with full CRUD operations.
              </p>

              <div className="d-grid gap-2 small mb-4">
                <div className="d-flex align-items-center gap-2">
                  <i className="bi bi-check-circle-fill text-info"></i>
                  <span>Direct MySQL INSERT, SELECT, UPDATE &amp; DELETE</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <i className="bi bi-check-circle-fill text-info"></i>
                  <span>Duplicate Roll Number &amp; Email protection</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <i className="bi bi-check-circle-fill text-info"></i>
                  <span>Search, view, edit, and delete student records</span>
                </div>
              </div>
            </div>

            <div>
              <div
                className={`p-3 rounded-3 mb-3 small ${
                  dbStatus.ok
                    ? 'bg-success bg-opacity-25 border border-success'
                    : 'bg-dark bg-opacity-25 border border-light border-opacity-25'
                }`}
              >
                <div className="fw-semibold d-flex align-items-center gap-2">
                  <i
                    className={`bi ${
                      dbStatus.ok ? 'bi-circle-fill text-success' : 'bi-exclamation-triangle-fill text-warning'
                    }`}
                  ></i>
                  <span>{dbStatus.text}</span>
                </div>
              </div>

              <Link to="/records" className="btn btn-light fw-semibold w-100">
                <i className="bi bi-table me-2"></i>View All Student Records
              </Link>
            </div>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="card-clean p-4 p-lg-5 h-100">
            <h4 className="fw-bold mb-1">Student Registration Form</h4>
            <p className="text-muted small mb-4">
              Enter the student details below to save directly to the local MySQL database.
            </p>

            {error && (
              <div className="alert alert-danger d-flex align-items-center gap-2 py-2 small" role="alert">
                <i className="bi bi-exclamation-circle-fill"></i>
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="alert alert-success py-2 small d-flex flex-wrap justify-content-between align-items-center gap-2">
                <span>
                  <i className="bi bi-check-circle-fill me-2"></i>
                  {success}
                </span>
                <Link to="/records" className="btn btn-sm btn-success fw-semibold">
                  View Records
                </Link>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-5">
                  <label className="form-label fw-semibold small">Roll Number *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. 1CR24CS042"
                    maxLength={30}
                    value={form.roll_number}
                    onChange={(e) => setForm({ ...form, roll_number: e.target.value })}
                    required
                  />
                </div>

                <div className="col-md-7">
                  <label className="form-label fw-semibold small">Full Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter student full name"
                    maxLength={100}
                    value={form.full_name}
                    onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold small">Email *</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="student@college.edu"
                    maxLength={120}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold small">Phone Number *</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="10-digit phone number"
                    maxLength={20}
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    required
                  />
                </div>

                <div className="col-md-8">
                  <label className="form-label fw-semibold small">Department *</label>
                  <select
                    className="form-select"
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    required
                  >
                    <option value="">Select department...</option>
                    {departments.map((d) => (
                      <option key={d.department_id} value={d.department_name}>
                        {d.department_code} — {d.department_name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-4">
                  <label className="form-label fw-semibold small">Semester *</label>
                  <select
                    className="form-select"
                    value={form.semester}
                    onChange={(e) => setForm({ ...form, semester: e.target.value })}
                    required
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                      <option key={s} value={s}>
                        Semester {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button type="submit" className="btn btn-primary w-100 py-2 fw-semibold mt-4" disabled={submitting}>
                {submitting ? 'Registering Student...' : 'Register Student'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
