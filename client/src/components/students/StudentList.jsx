import { useEffect, useState } from "react";
import { getStudents, deleteStudent } from "../../services/studentService";

export default function StudentList() {
  const [students, setStudents] = useState([]);

  const loadStudents = async () => {
    const { data } = await getStudents();
    setStudents(data);
  };

  useEffect(() => { loadStudents(); }, []);

  const handleDelete = async (id) => {
    await deleteStudent(id);
    loadStudents();
  };

  return (
    <div>
      <h3>Student List</h3>
      <ul>
        {students.map(s => (
          <li key={s._id}>
            {s.name} - {s.email}
            <button onClick={() => handleDelete(s._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}