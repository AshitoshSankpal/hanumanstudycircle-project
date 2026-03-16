import express from "express";
import Fee from "../models/Fee.js";
import { Parser } from "json2csv"; // for CSV export

const router = express.Router();

// Create a new fee record
router.post("/:studentId/create", async (req, res) => {
  try {
    const { month, amount } = req.body;
    const fee = new Fee({
      student: req.params.studentId,
      month,
      amount,
      status: "Pending"
    });
    await fee.save();
    res.status(201).json(fee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// View fee status for a student
router.get("/:studentId", async (req, res) => {
  try {
    const fees = await Fee.find({ student: req.params.studentId }).populate("student");
    res.json(fees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Record a payment
router.post("/:studentId/pay", async (req, res) => {
  try {
    const { month, amount, method } = req.body;
    let fee = await Fee.findOne({ student: req.params.studentId, month });

    if (!fee) {
      fee = new Fee({ student: req.params.studentId, month, amount, status: "Paid", paymentDate: new Date() });
    } else {
      fee.status = "Paid";
      fee.paymentDate = new Date();
      fee.history.push({ amount, method });
    }

    await fee.save();
    res.json(fee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Generate fee report (all students)
router.get("/report/all", async (req, res) => {
  try {
    const report = await Fee.find().populate("student");
    res.json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Download fee report as CSV
router.get("/report/download", async (req, res) => {
  try {
    const report = await Fee.find().populate("student");
    const fields = ["student.name", "month", "status", "amount", "paymentDate"];
    const parser = new Parser({ fields });
    const csv = parser.parse(report);

    res.header("Content-Type", "text/csv");
    res.attachment("fee-report.csv");
    return res.send(csv);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


//For dashboard
router.get("/report/all", async (req, res) => {
  const fees = await Fee.find().populate("student");
  res.json(fees);
});

router.post("/:studentId/create", async (req, res) => {
  const { studentId } = req.params;
  const fee = new Fee({ student: studentId, ...req.body, status: "Pending" });
  await fee.save();
  res.json(fee);
});


export default router;