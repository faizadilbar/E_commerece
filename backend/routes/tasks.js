const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const multer = require("multer");
const path = require("path");



const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "images/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

// Add Task
router.post("/add", upload.single("image"), async (req, res) => {
  try {
    const { email, title, description, price } = req.body;

    const newTask = new Task({
      email,
      title,
      description,
      price,
      image: req.file ? req.file.filename : ""
    });

    await newTask.save();

    res.json({ message: "Product added", task: newTask });

  } catch (err) {
    res.status(500).json({ message: "Error adding product" });
  }
});

// Get All Tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Error fetching all tasks" });
  }
});



// Get Tasks by Email
router.get("/:email", async (req, res) => {
  try {
    const tasks = await Task.find({ email: req.params.email });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Error fetching tasks" });
  }
});



// Delete Task
router.delete("/:id", async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting task" });
  }
});


// Update Task
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const { title, description, price } = req.body;

    const updateData = {
      title,
      description,
      price
    };

    if (req.file) {
      updateData.image = req.file.filename;
    }

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json({ message: "Product updated", task: updatedTask });

  } catch (err) {
    res.status(500).json({ message: "Error updating product" });
  }
});

module.exports = router;
