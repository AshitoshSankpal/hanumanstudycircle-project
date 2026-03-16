import { useState } from "react";
import { addStudent } from "../../services/studentService";

export default function StudentForm({ onSuccess }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addStudent(form);
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="p-3 border rounded">
      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="phone" placeholder="Phone" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <button type="submit">Add Student</button>
    </form>
  );
}