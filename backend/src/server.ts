import express from "express";
import mongoose from "mongoose";
import session from "express-session";
import cors from "cors";
import bcrypt from "bcryptjs";
import User from "./models/User";

const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

app.use(
  session({
    secret: "secret123",
    resave: false,
    saveUninitialized: false
  })
);

mongoose.connect("mongodb://127.0.0.1:27017/auth_app");

app.post("/register", async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    // Validation
    if (!firstName || !lastName) {
      return res.status(400).json({ error: "Name required" });
    }

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "Invalid email" });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: "Password too short" });
    }

    // 🔥 CHECK IF USER EXISTS (THIS FIXES YOUR ERROR)
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    // Hash password
    const hashed = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      firstName,
      lastName,
      email,
      password: hashed
    });

    // Save session
    (req.session as any).userId = user._id;

    res.json(user);

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.get("/me", async (req, res) => {
  const userId = (req.session as any).userId;
  if (!userId) return res.status(401).json(null);

  const user = await User.findById(userId);
  res.json(user);
});

app.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.json({ success: true });
  });
});

app.listen(5000, () => console.log("Server running on port 5000"));
