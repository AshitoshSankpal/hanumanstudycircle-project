import Book from "../models/Book.js";
import Student from "../models/Student.js";

// Add book
export const addBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Issue book
export const issueBook = async (req, res) => {
  try {
    const { bookId, studentId } = req.body;
    const book = await Book.findById(bookId);
    if (!book.available) return res.status(400).json({ error: "Book already issued" });

    book.available = false;
    book.issuedTo = studentId;
    book.issueDate = new Date();
    await book.save();

    await Student.findByIdAndUpdate(studentId, { $push: { booksIssued: book._id } });
    res.json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Return book
export const returnBook = async (req, res) => {
  try {
    const { bookId } = req.body;
    const book = await Book.findById(bookId);
    book.available = true;
    book.returnDate = new Date();

    // Optional fine calculation
    const daysIssued = Math.ceil((book.returnDate - book.issueDate) / (1000 * 60 * 60 * 24));
    if (daysIssued > 14) book.fine = (daysIssued - 14) * 10; // ₹10 per extra day

    await book.save();
    res.json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};