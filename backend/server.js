require("dotenv").config(); // must be at the top
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/tasks");


const app = express();
app.use(cors());
app.use(express.json());
app.use("/images", express.static("images"));
const cartRoutes = require("./routes/cart");
app.use("/api/cart", cartRoutes);



// Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI) // just pass the URI, options are default now
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
