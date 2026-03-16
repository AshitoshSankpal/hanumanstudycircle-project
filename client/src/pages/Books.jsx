import { useEffect, useState } from "react";
import { getBooks, addBook, updateBook, deleteBook } from "../services/bookService";

export default function Books() {
  const [books, setBooks] = useState([]);
  const [newBook, setNewBook] = useState({ title: "", author: "", isbn: "" });
  const [editBook, setEditBook] = useState(null);

  useEffect(() => {
    async function fetchBooks() {
      const res = await getBooks();
      setBooks(res.data);
    }
    fetchBooks();
  }, []);

  async function handleAddBook(e) {
    e.preventDefault();
    const res = await addBook(newBook);
    setBooks([...books, res.data]);
    setNewBook({ title: "", author: "", isbn: "" });
  }

  async function handleUpdateBook(e) {
    e.preventDefault();
    const res = await updateBook(editBook._id, editBook);
    setBooks(books.map(b => b._id === editBook._id ? res.data : b));
    setEditBook(null);
  }

  async function handleDeleteBook(id) {
    await deleteBook(id);
    setBooks(books.filter(b => b._id !== id));
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">📚 Book Management</h2>

      {/* Add Book Form */}
      <form className="row g-3 mb-4" onSubmit={handleAddBook}>
        <div className="col-md-4">
          <input type="text" className="form-control" placeholder="Title"
            value={newBook.title} onChange={(e) => setNewBook({ ...newBook, title: e.target.value })} required />
        </div>
        <div className="col-md-4">
          <input type="text" className="form-control" placeholder="Author"
            value={newBook.author} onChange={(e) => setNewBook({ ...newBook, author: e.target.value })} />
        </div>
        <div className="col-md-4">
          <input type="text" className="form-control" placeholder="ISBN"
            value={newBook.isbn} onChange={(e) => setNewBook({ ...newBook, isbn: e.target.value })} />
        </div>
        <div className="col-12">
          <button type="submit" className="btn btn-primary">Add Book</button>
        </div>
      </form>

      {/* Edit Book Form */}
      {editBook && (
        <form className="row g-3 mb-4" onSubmit={handleUpdateBook}>
          <div className="col-md-4">
            <input type="text" className="form-control" placeholder="Title"
              value={editBook.title} onChange={(e) => setEditBook({ ...editBook, title: e.target.value })} required />
          </div>
          <div className="col-md-4">
            <input type="text" className="form-control" placeholder="Author"
              value={editBook.author} onChange={(e) => setEditBook({ ...editBook, author: e.target.value })} />
          </div>
          <div className="col-md-4">
            <input type="text" className="form-control" placeholder="ISBN"
              value={editBook.isbn} onChange={(e) => setEditBook({ ...editBook, isbn: e.target.value })} />
          </div>
          <div className="col-12 d-flex gap-2">
            <button type="submit" className="btn btn-success">Update</button>
            <button type="button" className="btn btn-secondary" onClick={() => setEditBook(null)}>Cancel</button>
          </div>
        </form>
      )}

      {/* Books Table */}
      <table className="table table-striped table-hover">
        <thead className="table-dark">
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>ISBN</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b._id}>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.isbn}</td>
              <td>
                <button className="btn btn-sm btn-info me-2" onClick={() => setEditBook(b)}>Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDeleteBook(b._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}