import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../api/client';

export default function StudentRecordsPage() {
  const [students, setStudents] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [viewingStudent, setViewingStudent] = useState(null);
  const [editingStudent, setEditingStudent] = useState(null);
  const [editError, setEditError] = useState('');
  const [editForm, setEditForm] = useState({
    roll_number: '',
    full_name: '',
    email: '',
    phone: '',
    department: '',
    semester: '1',
  });
  const [saving, setSaving] = useState(false);
  const [deletingStudent, setDeletingStudent] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const loadStudents = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('search', search.trim());
      const query = params.toString();
      const data = await apiRequest(`/students${query ? `?${query}` : ''}`);
      setStudents(data.students || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    apiRequest('/departments')
      .then((d) => setDepartments(d.departments || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  const handleViewStudent = async (studentId) => {
    setError('');
    try {
      const data = await apiRequest(`/students/${studentId}`);
      setViewingStudent(data.student);
    } catch (err) {
      setError(err.message);
    }
  };

  const openEditModal = (st) => {
    setError('');
    setSuccess('');
    setEditError('');
    setEditingStudent(st);
    setEditForm({
      roll_number: st.roll_number || '',
      full_name: st.full_name || '',
      email: st.email || '',
      phone: st.phone || '',
      department: st.department || '',
      semester: String(st.semester || '1'),
    });
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingStudent) return;
    setSaving(true);
    setEditError('');
    setSuccess('');
    try {
      const data = await apiRequest(`/students/${editingStudent.student_id}`, {
        method: 'PUT',
        body: JSON.stringify({
          ...editForm,
          semester: Number(editForm.semester),
        }),
      });
      setSuccess(data.message || 'Student updated successfully.');
      setEditingStudent(null);
      await loadStudents();
    } catch (err) {
      setEditError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const openDeleteModal = (st) => {
    setError('');
    setSuccess('');
    setDeleteError('');
    setDeletingStudent(st);
  };

  const handleDeleteStudent = async () => {
    if (!deletingStudent) return;
    setDeleting(true);
    setDeleteError('');
    setSuccess('');
    try {
      const data = await apiRequest(`/students/${deletingStudent.student_id}`, { method: 'DELETE' });
      setSuccess(data.message || 'Student deleted successfully.');
      setDeletingStudent(null);
      await loadStudents();
    } catch (err) {
      setDeleteError(err.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
        <div>
          <h3 className="fw-bold mb-1">Student Records</h3>
          <p className="text-muted small mb-0">
            Showing {students.length} registered student(s) from MySQL <code>student_registration_db.students</code>.
          </p>
        </div>
        <Link to="/" className="btn btn-primary fw-semibold">
          <i className="bi bi-person-plus me-1"></i>Register New Student
        </Link>
      </div>

      {error && (
        <div className="alert alert-danger alert-dismissible fade show">
          {error}
          <button type="button" className="btn-close" onClick={() => setError('')}></button>
        </div>
      )}
      {success && (
        <div className="alert alert-success alert-dismissible fade show">
          {success}
          <button type="button" className="btn-close" onClick={() => setSuccess('')}></button>
        </div>
      )}

      <div className="card-clean p-3 mb-4">
        <div className="row g-2 align-items-center">
          <div className="col-md-9">
            <div className="input-group input-group-sm">
              <span className="input-group-text bg-white">
                <i className="bi bi-search text-muted"></i>
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Search students by Roll Number or Full Name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button type="button" className="btn btn-outline-secondary" onClick={() => setSearch('')}>
                  Clear
                </button>
              )}
            </div>
          </div>
          <div className="col-md-3 text-md-end">
            <button type="button" className="btn btn-sm btn-outline-secondary" onClick={loadStudents}>
              <i className="bi bi-arrow-clockwise me-1"></i>Refresh
            </button>
          </div>
        </div>
      </div>

      <div className="card-clean overflow-hidden">
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status" />
          </div>
        ) : students.length === 0 ? (
          <div className="p-5 text-center text-muted">No student records found.</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Student ID</th>
                  <th>Roll Number</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Department</th>
                  <th>Semester</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((st) => (
                  <tr key={st.student_id}>
                    <td className="font-monospace small">{st.student_id}</td>
                    <td className="font-monospace fw-semibold small">{st.roll_number}</td>
                    <td className="fw-semibold">{st.full_name}</td>
                    <td className="small text-muted">{st.email}</td>
                    <td className="small">{st.phone}</td>
                    <td className="small">{st.department}</td>
                    <td className="small">Sem {st.semester}</td>
                    <td className="text-end">
                      <div className="btn-group btn-group-sm">
                        <button
                          type="button"
                          className="btn btn-outline-primary"
                          title="View Student"
                          onClick={() => handleViewStudent(st.student_id)}
                        >
                          <i className="bi bi-eye me-1"></i>View
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline-secondary"
                          title="Edit Student"
                          onClick={() => openEditModal(st)}
                        >
                          <i className="bi bi-pencil me-1"></i>Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline-danger"
                          title="Delete Student"
                          onClick={() => openDeleteModal(st)}
                        >
                          <i className="bi bi-trash me-1"></i>Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* View Student Details Modal */}
      {viewingStudent && (
        <div className="modal-backdrop-custom">
          <div className="modal-dialog-custom p-4" style={{ maxWidth: '560px' }}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0">Student Details</h5>
              <button type="button" className="btn-close" onClick={() => setViewingStudent(null)}></button>
            </div>

            <div className="bg-light p-3 rounded-2">
              <table className="table table-sm table-borderless mb-0">
                <tbody>
                  <tr>
                    <td className="text-muted" style={{ width: '38%' }}>Student ID:</td>
                    <td className="font-monospace fw-semibold">{viewingStudent.student_id}</td>
                  </tr>
                  <tr>
                    <td className="text-muted">Roll Number:</td>
                    <td className="font-monospace fw-semibold">{viewingStudent.roll_number}</td>
                  </tr>
                  <tr>
                    <td className="text-muted">Full Name:</td>
                    <td className="fw-semibold">{viewingStudent.full_name}</td>
                  </tr>
                  <tr>
                    <td className="text-muted">Email:</td>
                    <td>{viewingStudent.email}</td>
                  </tr>
                  <tr>
                    <td className="text-muted">Phone:</td>
                    <td>{viewingStudent.phone}</td>
                  </tr>
                  <tr>
                    <td className="text-muted">Department:</td>
                    <td>{viewingStudent.department}</td>
                  </tr>
                  <tr>
                    <td className="text-muted">Semester:</td>
                    <td>Semester {viewingStudent.semester}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="text-end mt-3">
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setViewingStudent(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Student Modal */}
      {editingStudent && (
        <div className="modal-backdrop-custom">
          <div className="modal-dialog-custom p-4" style={{ maxWidth: '620px' }}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0">Edit Student (ID: {editingStudent.student_id})</h5>
              <button
                type="button"
                className="btn-close"
                disabled={saving}
                onClick={() => setEditingStudent(null)}
              ></button>
            </div>

            {editError && (
              <div className="alert alert-danger d-flex align-items-center gap-2 py-2 small" role="alert">
                <i className="bi bi-exclamation-circle-fill"></i>
                <span>{editError}</span>
              </div>
            )}

            <form onSubmit={handleSaveEdit}>
              <div className="row g-3">
                <div className="col-md-5">
                  <label className="form-label small fw-semibold">Roll Number *</label>
                  <input
                    type="text"
                    className="form-control"
                    maxLength={30}
                    value={editForm.roll_number}
                    onChange={(e) => setEditForm({ ...editForm, roll_number: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-7">
                  <label className="form-label small fw-semibold">Full Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    maxLength={100}
                    value={editForm.full_name}
                    onChange={(e) => setEditForm({ ...editForm, full_name: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Email *</label>
                  <input
                    type="email"
                    className="form-control"
                    maxLength={120}
                    value={editForm.email}
                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Phone Number *</label>
                  <input
                    type="text"
                    className="form-control"
                    maxLength={20}
                    value={editForm.phone}
                    onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-8">
                  <label className="form-label small fw-semibold">Department *</label>
                  <select
                    className="form-select"
                    value={editForm.department}
                    onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
                    required
                  >
                    {departments.length === 0 && editForm.department && (
                      <option value={editForm.department}>{editForm.department}</option>
                    )}
                    {departments.map((d) => (
                      <option key={d.department_id} value={d.department_name}>
                        {d.department_code} — {d.department_name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="form-label small fw-semibold">Semester *</label>
                  <select
                    className="form-select"
                    value={editForm.semester}
                    onChange={(e) => setEditForm({ ...editForm, semester: e.target.value })}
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

              <div className="d-flex justify-content-end gap-2 mt-4">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  disabled={saving}
                  onClick={() => setEditingStudent(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary fw-semibold" disabled={saving}>
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingStudent && (
        <div className="modal-backdrop-custom">
          <div className="modal-dialog-custom p-4" style={{ maxWidth: '480px' }}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0 text-danger">Delete Student Record</h5>
              <button
                type="button"
                className="btn-close"
                disabled={deleting}
                onClick={() => setDeletingStudent(null)}
              ></button>
            </div>

            {deleteError && (
              <div className="alert alert-danger d-flex align-items-center gap-2 py-2 small" role="alert">
                <i className="bi bi-exclamation-circle-fill"></i>
                <span>{deleteError}</span>
              </div>
            )}

            <p className="mb-3">
              Are you sure you want to delete <strong>{deletingStudent.full_name}</strong> (
              <span className="font-monospace">{deletingStudent.roll_number}</span>) from the MySQL database?
            </p>

            <div className="d-flex justify-content-end gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary"
                disabled={deleting}
                onClick={() => setDeletingStudent(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger fw-semibold"
                disabled={deleting}
                onClick={handleDeleteStudent}
              >
                {deleting ? 'Deleting...' : 'Delete Student'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
