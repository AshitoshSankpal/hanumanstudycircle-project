import { useEffect, useState } from "react";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
  issueBookToStudent,
  returnBookFromStudent
} from "../services/studentService";
import { getBooks } from "../services/bookService";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [books, setBooks] = useState([]);
  const [newStudent, setNewStudent] = useState({ name: "", email: "", phone: "" });
  const [editStudent, setEditStudent] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const studentRes = await getStudents();
      const bookRes = await getBooks();
      setStudents(studentRes.data);
      setBooks(bookRes.data);
    }
    fetchData();
  }, []);

  async function handleAddStudent(e) {
    e.preventDefault();
    try {
      const res = await addStudent(newStudent);
      setStudents([...students, res.data]);
      setNewStudent({ name: "", email: "", phone: "" });
    } catch (err) {
      console.error("Error adding student:", err);
    }
  }

  async function handleUpdateStudent(id) {
    try {
      const res = await updateStudent(id, editStudent);
      setStudents(students.map((s) => (s._id === id ? res.data : s)));
      setEditStudent(null);
    } catch (err) {
      console.error("Error updating student:", err);
    }
  }

  async function handleDeleteStudent(id) {
    try {
      await deleteStudent(id);
      setStudents(students.filter((s) => s._id !== id));
    } catch (err) {
      console.error("Error deleting student:", err);
    }
  }

  async function handleIssueBook(studentId, bookId) {
    try {
      const issuedDate = new Date();
      const res = await issueBookToStudent(studentId, bookId, issuedDate);
      setStudents(students.map((s) => (s._id === studentId ? res.data : s)));
    } catch (err) {
      console.error("Error issuing book:", err);
    }
  }

  async function handleReturnBook(studentId, bookId) {
    try {
      const res = await returnBookFromStudent(studentId, bookId);
      setStudents(students.map((s) => (s._id === studentId ? res.data : s)));
    } catch (err) {
      console.error("Error returning book:", err);
    }
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">👨‍🎓 Student Management</h2>

      {/* Add Student Form */}
      <form className="row g-3 mb-4" onSubmit={handleAddStudent}>
        <div className="col-md-4">
          <input type="text" className="form-control" placeholder="Name"
            value={newStudent.name} onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })} required />
        </div>
        <div className="col-md-4">
          <input type="email" className="form-control" placeholder="Email"
            value={newStudent.email} onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })} />
        </div>
        <div className="col-md-4">
          <input type="text" className="form-control" placeholder="Phone"
            value={newStudent.phone} onChange={(e) => setNewStudent({ ...newStudent, phone: e.target.value })} />
        </div>
        <div className="col-12">
          <button type="submit" className="btn btn-primary">Add Student</button>
        </div>
      </form>

      {/* Student List */}
      <div className="row">
        {students.map((s) => (
          <div key={s._id} className="col-md-6 mb-4">
            <div className="card shadow-sm">
              <div className="card-body">
                {editStudent?.id === s._id ? (
                  <>
                    <input type="text" className="form-control mb-2"
                      value={editStudent.name}
                      onChange={(e) => setEditStudent({ ...editStudent, name: e.target.value })} />
                    <input type="email" className="form-control mb-2"
                      value={editStudent.email}
                      onChange={(e) => setEditStudent({ ...editStudent, email: e.target.value })} />
                    <input type="text" className="form-control mb-2"
                      value={editStudent.phone}
                      onChange={(e) => setEditStudent({ ...editStudent, phone: e.target.value })} />
                    <button className="btn btn-success me-2" onClick={() => handleUpdateStudent(s._id)}>Save</button>
                    <button className="btn btn-secondary" onClick={() => setEditStudent(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <h5 className="card-title">{s.name}</h5>
                    <p className="card-text">{s.email}</p>
                    <p className="card-text">{s.phone}</p>
                    <button className="btn btn-info btn-sm me-2"
                      onClick={() => setEditStudent({ id: s._id, name: s.name, email: s.email, phone: s.phone })}>
                      Edit
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDeleteStudent(s._id)}>Delete</button>
                  </>
                )}

                <h6 className="mt-3">Books Issued:</h6>
                {s.booksIssued?.length > 0 ? (
                  <ul className="list-group mb-2">
                    {s.booksIssued.map((b) => (
                      <li key={b.book._id} className="list-group-item d-flex justify-content-between align-items-center">
                        {b.book.title} — {b.issuedDate ? new Date(b.issuedDate).toLocaleDateString() : "No date"}
                        <button className="btn btn-sm btn-outline-danger"
                          onClick={() => handleReturnBook(s._id, b.book._id)}>Return</button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted">No books issued.</p>
                )}

                <select className="form-select"
                  onChange={(e) => handleIssueBook(s._id, e.target.value)} defaultValue="">
                  <option value="" disabled>Issue a book</option>
                  {books.map((b) => (
                    <option key={b._id} value={b._id}>{b.title}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}