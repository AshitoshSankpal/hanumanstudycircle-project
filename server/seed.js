import mongoose from "mongoose";
import dotenv from "dotenv";
import Student from "./models/Student.js";

dotenv.config();

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB Connected");

    // Clear existing students
    await Student.deleteMany();

    // Insert sample students
    const students = [
      {
        name: "Ashitosh Sankpal",
        phone: "9876543210",
        email: "ashitosh@example.com",
        joinDate: new Date("2026-01-15"),
        fees: [
          { month: "January", status: "Paid" },
          { month: "February", status: "Pending" },
        ],
        booksIssued: [],
      },
      {
        name: "John Doe",
        phone: "9123456789",
        email: "john@example.com",
        joinDate: new Date("2026-02-01"),
        fees: [
          { month: "January", status: "Pending" },
          { month: "February", status: "Paid" },
        ],
        booksIssued: [],
      },
      {
        name: "Jane Smith",
        phone: "9988776655",
        email: "jane@example.com",
        joinDate: new Date("2026-02-10"),
        fees: [
          { month: "January", status: "Paid" },
          { month: "February", status: "Paid" },
        ],
        booksIssued: [],
      },
    ];

    await Student.insertMany(students);
    console.log("Sample students inserted");

    mongoose.connection.close();
  } catch (err) {
    console.error("Seeding error:", err);
    mongoose.connection.close();
  }
}

seed();