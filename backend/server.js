// backend/server.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const User = require("./models/User");
const Application = require("./models/Application");

const app = express();

app.use(cors());
app.use(express.json());

// optional: keep mongoose quiet about strictQuery deprecation
mongoose.set("strictQuery", false);

// CONNECT (no useNewUrlParser / useUnifiedTopology options)
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Atlas Connected"))
  .catch((err) => {
    console.error("MongoDB Error:", err);
    
    // don't exit here — you can keep server running to get nicer errors,
    // but you may prefer process.exit(1) in production
  });

/* ===== ROUTES ===== */

// Register
app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = new User({ name, email, password });
    await user.save();
    res.json(user);
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Login
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });
    res.json(user);
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Add application (with debug log)
app.post("/applications", async (req, res) => {
  try {
    console.log("Application Received:", req.body);
    const application = new Application(req.body);
    await application.save();
    res.json(application);
  } catch (err) {
    console.error("Save application error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get user applications
app.get("/applications/:userId", async (req, res) => {
  try {
    const apps = await Application.find({ userId: req.params.userId });
    res.json(apps);
  } catch (err) {
    console.error("Get applications error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete
app.delete("/applications/:id", async (req, res) => {
  try {
    await Application.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Update
app.put("/applications/:id", async (req, res) => {
  try {
    await Application.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Updated" });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* START SERVER */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));