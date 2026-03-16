import { useState } from "react";
import { issueBook } from "../../services/bookService";

export default function IssueBook({ onSuccess }) {
  const [form, setForm] = useState({ bookId: "", studentId: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await issueBook(form);
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="bookId" placeholder="Book ID" onChange={handleChange} />
      <input name="studentId" placeholder="Student ID" onChange={handleChange} />
      <button type="submit">Issue Book</button>
    </form>
  );
}