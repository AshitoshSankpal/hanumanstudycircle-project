import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String },
  isbn: { type: String },
  issuedTo: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
  issueDate: { type: Date }
}, { timestamps: true });

export default mongoose.model("Book", bookSchema);