import Fee from "../models/Fee.js";
import { generateMonthlyFee } from "../utils/autoMonthlyFee.js";

// Get fee status
export const getFees = async (req, res) => {
  const fees = await Fee.find().populate("student");
  res.json(fees);
};

// Pay fee
export const payFee = async (req, res) => {
  try {
    const { studentId, month, amount } = req.body;
    let fee = await Fee.findOne({ student: studentId, month });

    if (!fee) {
      fee = await Fee.create({ student: studentId, month });
    }

    fee.status = "Paid";
    fee.paymentHistory.push({ date: new Date(), amount });
    await fee.save();

    res.json(fee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Auto-generate monthly fee
export const autoGenerateFee = async (req, res) => {
  try {
    const { student } = req.body;
    generateMonthlyFee(student);
    await student.save();
    res.json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};