const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const courseRoutes = require("./routes/courseRoutes");
const authRoutes = require("./routes/authRoutes");
const instituteRoutes = require("./routes/instituteRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const dropdownRoutes = require("./routes/dropdownRoutes");

const app = express(); // ✅ MUST be before app.use

app.use(cors());
app.use(express.json());


app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/institutes", instituteRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/dropdowns", dropdownRoutes);


mongoose
  .connect("mongodb://127.0.0.1:27017/billmon")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error:", err));

app.listen(5000, () => {
  console.log("✅ Server running on port 5000");
});
