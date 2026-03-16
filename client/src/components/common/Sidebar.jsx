import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div
      className="d-flex flex-column flex-shrink-0 p-3 bg-dark text-white"
      style={{ width: "250px", minHeight: "100vh" }}
    >
      <h4 className="mb-4">Hanuman Study Circle</h4>
      <ul className="nav nav-pills flex-column mb-auto">
        <li className="nav-item">
          <Link to="/dashboard" className="nav-link text-white">
            <i className="bi bi-speedometer2 me-2"></i> Dashboard
          </Link>
        </li>
        <li>
          <Link to="/students" className="nav-link text-white">
            <i className="bi bi-people me-2"></i> Students
          </Link>
        </li>
        <li>
          <Link to="/books" className="nav-link text-white">
            <i className="bi bi-book me-2"></i> Books
          </Link>
        </li>
        <li>
          <Link to="/fees" className="nav-link text-white">
            <i className="bi bi-cash-stack me-2"></i> Fees
          </Link>
        </li>
      </ul>
      <hr />
      <p className="text-center small">© 2026 Hanuman Study Circle</p>
    </div>
  );
}