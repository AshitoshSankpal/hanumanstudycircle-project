import { useEffect, useState } from "react";
import {
  createFeeRecord,
  getFeeStatus,
  payFee,
  getFeeReport,
  downloadFeeReport
} from "../services/feeService";
import { getStudents } from "../services/studentService";

export default function Fees() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [fees, setFees] = useState([]);
  const [report, setReport] = useState([]);
  const [newFee, setNewFee] = useState({ month: "", amount: "" });

  useEffect(() => {
    async function fetchStudents() {
      const res = await getStudents();
      setStudents(res.data);
    }
    fetchStudents();
  }, []);

  async function handleViewFees(studentId) {
    const res = await getFeeStatus(studentId);
    setSelectedStudent(studentId);
    setFees(res.data);
  }

  async function handleCreateFee(e) {
    e.preventDefault();
    if (!selectedStudent) return alert("Select a student first");
    const res = await createFeeRecord(selectedStudent, newFee);
    setFees([...fees, res.data]);
    setNewFee({ month: "", amount: "" });
  }

  async function handlePayFee(studentId, month, amount, method) {
    const res = await payFee(studentId, { month, amount, method });
    setFees(fees.map(f => f._id === res.data._id ? res.data : f));
  }

  async function handleGenerateReport() {
    const res = await getFeeReport();
    setReport(res.data);
  }

  async function handleDownloadReport() {
    const res = await downloadFeeReport();
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "fee-report.csv");
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">💰 Fees Management</h2>

      {/* Student Selector */}
      <div className="mb-3">
        <select className="form-select" onChange={(e) => handleViewFees(e.target.value)} defaultValue="">
          <option value="" disabled>Select Student</option>
          {students.map((s) => (
            <option key={s._id} value={s._id}>{s.name}</option>
          ))}
        </select>
      </div>

      {/* Create Fee Record Form */}
      {selectedStudent && (
        <form className="row g-3 mb-4" onSubmit={handleCreateFee}>
          <div className="col-md-4">
            <input type="text" className="form-control" placeholder="Month"
              value={newFee.month} onChange={(e) => setNewFee({ ...newFee, month: e.target.value })} required />
          </div>
          <div className="col-md-4">
            <input type="number" className="form-control" placeholder="Amount"
              value={newFee.amount} onChange={(e) => setNewFee({ ...newFee, amount: e.target.value })} required />
          </div>
          <div className="col-md-4">
            <button type="submit" className="btn btn-primary w-100">Create Fee Record</button>
          </div>
        </form>
      )}

      {/* Fee Status */}
      {fees.length > 0 && (
        <div className="card mb-4">
          <div className="card-body">
            <h3 className="card-title">Fee Status</h3>
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Status</th>
                  <th>Amount</th>
                  <th>Actions</th>
                  <th>History</th>
                </tr>
              </thead>
              <tbody>
                {fees.map((f) => (
                  <tr key={f._id}>
                    <td>{f.month}</td>
                    <td>{f.status}</td>
                    <td>₹{f.amount}</td>
                    <td>
                      {f.status === "Pending" && (
                        <>
                          <button className="btn btn-sm btn-outline-success me-2"
                            onClick={() => handlePayFee(selectedStudent, f.month, f.amount, "Cash")}>
                            Pay Cash
                          </button>
                          <button className="btn btn-sm btn-outline-primary"
                            onClick={() => handlePayFee(selectedStudent, f.month, f.amount, "Online")}>
                            Pay Online
                          </button>
                        </>
                      )}
                    </td>
                    <td>
                      {f.history?.length > 0 ? (
                        <ul className="list-group list-group-flush">
                          {f.history.map((h, i) => (
                            <li key={i} className="list-group-item">
                              Paid ₹{h.amount} via {h.method} on {new Date(h.date).toLocaleDateString()}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span className="text-muted">No history</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Fee Report */}
      <div className="mb-3">
        <button className="btn btn-secondary me-2" onClick={handleGenerateReport}>Generate Fee Report</button>
        <button className="btn btn-warning" onClick={handleDownloadReport}>Download Report (CSV)</button>
      </div>

      {report.length > 0 && (
        <div className="card">
          <div className="card-body">
            <h3 className="card-title">Fee Report (All Students)</h3>
            <table className="table table-hover">
              <thead className="table-dark">
                <tr>
                  <th>Student</th>
                  <th>Month</th>
                  <th>Status</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {report.map((r) => (
                  <tr key={r._id}>
                    <td>{r.student?.name}</td>
                    <td>{r.month}</td>
                    <td>{r.status}</td>
                    <td>₹{r.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}