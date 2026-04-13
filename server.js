require('dotenv').config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Routes
const authRoutes = require("./routes/authRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const uploadRoutes = require("./routes/uploadRoutes");

const app = express();

// ✅ Middleware
app.use(express.json());   // IMPORTANT for req.body
app.use(cors());

// ✅ Test Route
app.get("/", (req, res) => {
  res.send("API Running 🚀");
});

// ✅ Routes
app.use("/api/auth", authRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/upload", uploadRoutes);

// ✅ Debug ENV (only once)
console.log("ENV:", process.env.MONGO_URI);

// ✅ MongoDB Connection + Server Start
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected ✅");

    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on port ${process.env.PORT || 5000} 🚀`);
    });
  })
  .catch((err) => {
    console.error("MongoDB Error ❌:", err.message);
  });