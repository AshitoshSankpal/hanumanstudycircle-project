import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: String,
  email: { type: String, unique: true },
  joinDate: { type: Date, default: Date.now },
  fees: [
    {
      month: String,
      status: { type: String, enum: ["Paid", "Pending"], default: "Pending" }
    }
  ],
  booksIssued: [
    {
      book: { type: mongoose.Schema.Types.ObjectId, ref: "Book" },
      issuedDate: { type: Date, default: Date.now }
    }
  ]
});

export default mongoose.model("Student", studentSchema);