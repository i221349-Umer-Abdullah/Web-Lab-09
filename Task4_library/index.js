require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const categoryRoutes = require("./routes/categories");
const bookRoutes = require("./routes/books");

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.use("/api/categories", categoryRoutes);
app.use("/api/books", bookRoutes);

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`Task 4 server running on port ${PORT}`));
