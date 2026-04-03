require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const streamingRoutes = require("./routes/streaming");

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.use("/api/auth", authRoutes);
app.use("/api", streamingRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Task 3 server running on port ${PORT}`));
