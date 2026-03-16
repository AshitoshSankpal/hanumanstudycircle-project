import express from "express";
import Student from "../models/Student.js";
import Book from "../models/Book.js";

const router = express.Router();

// CREATE student
router.post("/", async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ all students
router.get("/", async (req, res) => {
  try {
    const students = await Student.find().populate("booksIssued.book");
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE student
router.put("/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate("booksIssued.book");
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE student
router.delete("/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json({ message: "Student deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ISSUE book with date
router.post("/:id/issue-book", async (req, res) => {
  try {
    const { bookId, issuedDate } = req.body;
    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ error: "Book not found" });

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { $push: { booksIssued: { book: bookId, issuedDate } } },
      { new: true }
    ).populate("booksIssued.book");

    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// RETURN book
router.post("/:id/return-book", async (req, res) => {
  try {
    const { bookId } = req.body;
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { $pull: { booksIssued: { book: bookId } } },
      { new: true }
    ).populate("booksIssued.book");

    if (!student) return res.status(404).json({ error: "Student not found" });
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//fordashboard
router.get("/", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

router.post("/", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.json(student);
});


export default router;