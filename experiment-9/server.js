require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const User = require("./models/User");
const auth = require("./middleware/auth");

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(express.static("public"));

app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password || password.length < 6)
      return res.status(400).json({ message: "Enter name, email and a password of 6+ characters." });
    if (await User.findOne({ email }))
      return res.status(409).json({ message: "Email is already registered." });
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
    res.status(201).json({ message: "Registration successful.", user: { name: user.name, email: user.email } });
  } catch (error) {
    res.status(500).json({ message: "Could not register user." });
  }
});

app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password || "", user.password)))
    return res.status(401).json({ message: "Invalid email or password." });
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
  res.cookie("token", token, {
    httpOnly: true, sameSite: "strict",
    secure: process.env.NODE_ENV === "production", maxAge: 3600000
  });
  res.json({ message: "Login successful." });
});

app.get("/api/profile", auth, async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  if (!user) return res.status(404).json({ message: "User not found." });
  res.json({ name: user.name, email: user.email });
});

app.post("/api/logout", (req, res) => {
  res.clearCookie("token", { httpOnly: true, sameSite: "strict",
    secure: process.env.NODE_ENV === "production" });
  res.json({ message: "Logged out successfully." });
});

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(PORT, () => console.log(`Authentication app running on port ${PORT}`)))
  .catch(error => { console.error("MongoDB connection failed:", error.message); process.exit(1); });