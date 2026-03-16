import api from "./api";

export const getStudents = () => api.get("/students");
export const addStudent = (data) => api.post("/students", data);
export const updateStudent = (id, data) => api.put(`/students/${id}`, data);
export const deleteStudent = (id) => api.delete(`/students/${id}`);
export const issueBookToStudent = (studentId, bookId, issuedDate) =>
  api.post(`/students/${studentId}/issue-book`, { bookId, issuedDate });
export const returnBookFromStudent = (studentId, bookId) =>
  api.post(`/students/${studentId}/return-book`, { bookId });