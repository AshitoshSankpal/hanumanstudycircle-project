import mongoose from "mongoose";

const feeSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  month: { type: String, required: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: ["Paid", "Pending"], default: "Pending" },
  paymentDate: { type: Date },
  history: [
    {
      amount: Number,
      date: { type: Date, default: Date.now },
      method: { type: String, enum: ["Cash", "Online"], default: "Cash" }
    }
  ]
});

export default mongoose.model("Fee", feeSchema);