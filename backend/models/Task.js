const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ""
  },
  price: {
    type: Number,
    required: true
  },
  image: {
  type: String,
  default: ""
}

}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);
