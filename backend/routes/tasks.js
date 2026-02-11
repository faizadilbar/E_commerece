const express = require("express");
const router = express.Router();
const Task = require("../models/Task");


// Add Task
router.post("/add", async (req, res) => {
  try {
    const { email, title, description } = req.body;

    const newTask = new Task({
      email,
      title,
      description
    });

    await newTask.save();

    res.json({
      message: "Task added successfully",
      task: newTask
    });

  } catch (err) {
    res.status(500).json({ message: "Error adding task" });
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
router.put("/:id", async (req, res) => {
  try {
    const { title, description } = req.body;

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      { title, description },
      { new: true }   // return updated document
    );

    res.json({
      message: "Task updated successfully",
      task: updatedTask
    });

  } catch (err) {
    res.status(500).json({ message: "Error updating task" });
  }
});

module.exports = router;
