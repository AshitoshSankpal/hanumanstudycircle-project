import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config();

async function seedAdmin() {
  await mongoose.connect("mongodb://localhost:27017/project", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  const email = "ashitoshsankpal7@gmail.com";
  const plainPassword = "Ashitosh@2003"; // 👈 your chosen password
  const hashedPassword = await bcrypt.hash(plainPassword, 10);

  const existing = await User.findOne({ email });
  if (existing) {
    console.log("Admin already exists:", existing.email);
  } else {
    const admin = new User({ email, password: hashedPassword });
    await admin.save();
    console.log("Admin user created:", email);
  }

  mongoose.disconnect();
}

seedAdmin();