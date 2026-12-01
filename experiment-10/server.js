const express = require("express");
const path = require("path");
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let registrations = [];
app.post("/api/register", (req, res) => {
  const { name, email, course } = req.body;
  if (!name || !email || !course)
    return res.status(400).json({ message: "Please fill all fields." });
  const entry = { id: Date.now(), name, email, course };
  registrations.push(entry);
  res.status(201).json({ message: "Registration saved.", student: entry });
});
app.get("/api/students", (req, res) => res.json(registrations));
app.get("/api/health", (req, res) => res.json({ status: "ok" }));
const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => console.log(`Dynamic website running on port ${PORT}`));