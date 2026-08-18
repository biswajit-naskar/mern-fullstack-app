const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
dotenv.config();
const app = express();
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));
app.use(cookieParser());
app.use(express.json());
mongoose.connect("mongodb://localhost:27017/codveda_fullstack")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ MongoDB Error:", err));
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.get("/", (req, res) => {
  res.json({ message: "Welcome to Codveda Full-Stack API" });
});
const PORT = process.env.PORT || 5002;
app.listen(PORT, () => {
  console.log(`🚀 Full-Stack Server running on http://localhost:${PORT}`);
});
