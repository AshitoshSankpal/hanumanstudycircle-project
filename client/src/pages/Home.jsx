// export default function Home() {
//   return ;
// }
import { useEffect, useState } from "react";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement
} from "chart.js";
import { getStudents, addStudent } from "../services/studentService";
import { getBooks, addBook } from "../services/bookService";
import { getFeeReport, createFeeRecord } from "../services/feeService";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement
);

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [books, setBooks] = useState([]);
  const [fees, setFees] = useState([]);

  // Modal states
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [showBookModal, setShowBookModal] = useState(false);
  const [showFeeModal, setShowFeeModal] = useState(false);

  const [newStudent, setNewStudent] = useState({ name: "", email: "" });
  const [newBook, setNewBook] = useState({ title: "", author: "", isbn: "" });
  const [newFee, setNewFee] = useState({ studentId: "", month: "", amount: "" });

  useEffect(() => {
    async function fetchData() {
      try {
        const sRes = await getStudents();
        setStudents(sRes.data);

        const bRes = await getBooks();
        setBooks(bRes.data);

        const fRes = await getFeeReport();
        setFees(fRes.data);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      }
    }
    fetchData();
  }, []);

  // Analytics
  const totalStudents = students.length;
  const totalBooks = books.length;
  const totalFees = fees.reduce((sum, f) => sum + f.amount, 0);
  const pendingFees = fees.filter(f => f.status === "Pending").length;
  const paidFees = fees.filter(f => f.status === "Paid").length;

  // Chart Data
  const feeStatusData = {
    labels: ["Paid", "Pending"],
    datasets: [{ data: [paidFees, pendingFees], backgroundColor: ["#2ecc71", "#e74c3c"] }]
  };

  const overviewData = {
    labels: ["Students", "Books", "Total Fees"],
    datasets: [{ label: "Counts", data: [totalStudents, totalBooks, totalFees], backgroundColor: ["#3498db", "#9b59b6", "#f1c40f"] }]
  };

  // Monthly Fees Trend
  const monthlyData = {};
  fees.forEach(f => {
    if (f.paymentDate) {
      const month = new Date(f.paymentDate).toLocaleString("default", { month: "short" });
      monthlyData[month] = (monthlyData[month] || 0) + f.amount;
    }
  });
  const lineData = {
    labels: Object.keys(monthlyData),
    datasets: [{ label: "Fees Collected", data: Object.values(monthlyData), fill: false, borderColor: "#2980b9", tension: 0.1 }]
  };

  // Handlers for quick actions
  async function handleAddStudent(e) {
    e.preventDefault();
    const res = await addStudent(newStudent);
    setStudents([...students, res.data]);
    setNewStudent({ name: "", email: "" });
    setShowStudentModal(false);
  }

  async function handleAddBook(e) {
    e.preventDefault();
    const res = await addBook(newBook);
    setBooks([...books, res.data]);
    setNewBook({ title: "", author: "", isbn: "" });
    setShowBookModal(false);
  }

  async function handleAddFee(e) {
    e.preventDefault();
    const res = await createFeeRecord(newFee.studentId, { month: newFee.month, amount: newFee.amount });
    setFees([...fees, res.data]);
    setNewFee({ studentId: "", month: "", amount: "" });
    setShowFeeModal(false);
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">📊 Dashboard Overview</h2>

      {/* Quick Actions */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card border-primary">
            <div className="card-body text-center">
              <h5 className="card-title">Add Student</h5>
              <button className="btn btn-primary" onClick={() => setShowStudentModal(true)}>Add</button>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-success">
            <div className="card-body text-center">
              <h5 className="card-title">Add Book</h5>
              <button className="btn btn-success" onClick={() => setShowBookModal(true)}>Add</button>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-warning">
            <div className="card-body text-center">
              <h5 className="card-title">Record Fee</h5>
              <button className="btn btn-warning" onClick={() => setShowFeeModal(true)}>Record</button>
            </div>
          </div>
        </div>
      </div>

      {/* Cards Row */}
      <div className="row mb-4">
        <div className="col-md-4"><div className="card text-white bg-primary mb-3"><div className="card-body"><h5 className="card-title">Students</h5><p className="card-text">{totalStudents}</p></div></div></div>
        <div className="col-md-4"><div className="card text-white bg-success mb-3"><div className="card-body"><h5 className="card-title">Books</h5><p className="card-text">{totalBooks}</p></div></div></div>
        <div className="col-md-4"><div className="card text-white bg-warning mb-3"><div className="card-body"><h5 className="card-title">Total Fees Collected</h5><p className="card-text">₹{totalFees}</p></div></div></div>
      </div>

      {/* Charts Row */}
      <div className="row">
        <div className="col-md-6"><div className="card mb-4"><div className="card-body"><h5 className="card-title">Fee Status</h5><Doughnut data={feeStatusData} /></div></div></div>
        <div className="col-md-6"><div className="card mb-4"><div className="card-body"><h5 className="card-title">Overview</h5><Bar data={overviewData} /></div></div></div>
      </div>

      {/* Monthly Fees Trend */}
      <div className="card mb-4"><div className="card-body"><h5 className="card-title">Monthly Fees Trend</h5><Line data={lineData} /></div></div>

      {/* Summary */}
      <div className="card mb-4"><div className="card-body"><h5 className="card-title">Summary</h5><ul><li>Total Students: {totalStudents}</li><li>Total Books: {totalBooks}</li><li>Total Fees Collected: ₹{totalFees}</li><li>Paid Fees Records: {paidFees}</li><li>Pending Fees Records: {pendingFees}</li></ul></div></div>

      {/* Recent Activity */}
      <div className="card mb-4"><div className="card-body"><h5 className="card-title">Recent Activity</h5>
        <table className="table table-striped"><thead><tr><th>Type</th><th>Name</th><th>Date</th></tr></thead><tbody>
          {students.slice(-5).map(s => (<tr key={s._id}><td>Student</td><td>{s.name}</td><td>{new Date(s.joinDate).toLocaleDateString()}</td></tr>))}
          {books.slice(-5).map(b => (<tr key={b._id}><td>Book</td><td>{b.title}</td><td>{new Date(b.createdAt).toLocaleDateString()}</td></tr>))}
          {fees.slice(-5).map(f => (<tr key={f._id}><td>Fee</td><td>{f.student?.name}</td><td>{f.paymentDate ? new Date(f.paymentDate).toLocaleDateString() : "-"}</td></tr>))}
                </tbody></table>
      </div>
    </div>

      {/* Student Modal */}
      {showStudentModal && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <form onSubmit={handleAddStudent}>
                <div className="modal-header">
                  <h5 className="modal-title">Add Student</h5>
                  <button type="button" className="btn-close" onClick={() => setShowStudentModal(false)}></button>
                </div>
                <div className="modal-body">
                  <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Name"
                    value={newStudent.name}
                    onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                    required
                  />
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Email"
                    value={newStudent.email}
                    onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
                  />
                </div>
                <div className="modal-footer">
                  <button type="submit" className="btn btn-primary">Save</button>
                  <button type="button" className="btn btn-secondary" onClick={() => setShowStudentModal(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Book Modal */}
      {showBookModal && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <form onSubmit={handleAddBook}>
                <div className="modal-header">
                  <h5 className="modal-title">Add Book</h5>
                  <button type="button" className="btn-close" onClick={() => setShowBookModal(false)}></button>
                </div>
                <div className="modal-body">
                  <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Title"
                    value={newBook.title}
                    onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                    required
                  />
                  <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Author"
                    value={newBook.author}
                    onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
                  />
                  <input
                    type="text"
                    className="form-control"
                    placeholder="ISBN"
                    value={newBook.isbn}
                    onChange={(e) => setNewBook({ ...newBook, isbn: e.target.value })}
                  />
                </div>
                <div className="modal-footer">
                  <button type="submit" className="btn btn-success">Save</button>
                  <button type="button" className="btn btn-secondary" onClick={() => setShowBookModal(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Fee Modal */}
      {showFeeModal && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <form onSubmit={handleAddFee}>
                <div className="modal-header">
                  <h5 className="modal-title">Record Fee</h5>
                  <button type="button" className="btn-close" onClick={() => setShowFeeModal(false)}></button>
                </div>
                <div className="modal-body">
                  <select
                    className="form-control mb-2"
                    value={newFee.studentId}
                    onChange={(e) => setNewFee({ ...newFee, studentId: e.target.value })}
                    required
                  >
                    <option value="">Select Student</option>
                    {students.map(s => (
                      <option key={s._id} value={s._id}>{s.name}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    className="form-control mb-2"
                    placeholder="Month"
                    value={newFee.month}
                    onChange={(e) => setNewFee({ ...newFee, month: e.target.value })}
                    required
                  />
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Amount"
                    value={newFee.amount}
                    onChange={(e) => setNewFee({ ...newFee, amount: e.target.value })}
                    required
                  />
                </div>
                <div className="modal-footer">
                  <button type="submit" className="btn btn-warning">Save</button>
                  <button type="button" className="btn btn-secondary" onClick={() => setShowFeeModal(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}