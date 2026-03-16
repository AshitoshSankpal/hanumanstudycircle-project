import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Books from "./pages/Books";   // ✅ import Books page
import Fees from "./pages/Fees";
import NotFound from "./pages/NotFound";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/students" element={<Students />} />
      <Route path="/books" element={<Books />} />   {/* ✅ add Books route */}
      <Route path="/fees" element={<Fees />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}