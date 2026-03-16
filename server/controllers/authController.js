import Admin from "../models/Admin.js";
import { generateToken } from "../utils/generateToken.js";

// Admin login
export const loginAdmin = async (req, res) => {
  const { username, password } = req.body;
  const admin = await Admin.findOne({ username });

  if (admin && (await admin.matchPassword(password))) {
    res.json({
      _id: admin._id,
      username: admin.username,
      token: generateToken(admin._id),
    });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
};

// Register admin (optional, for setup)
export const registerAdmin = async (req, res) => {
  const { username, password } = req.body;
  const adminExists = await Admin.findOne({ username });
  if (adminExists) return res.status(400).json({ error: "Admin already exists" });

  const admin = await Admin.create({ username, password });
  res.status(201).json({ message: "Admin created", admin });
};