const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema(
  {
    // Category 1: Task Information
    title: {
      type: String,
      required: [true, "Task title description header cannot be blank."],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Detailed task context info is mandatory."],
      trim: true,
    },
    // Category 2: Status Lifecycle State
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Completed"],
      default: "Pending",
    },
    // Category 3: Ownership Relational Link
    assignedUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Binds this task immutably to a specific User document
      required: [
        true,
        "A task must specify a valid owner user document ID reference.",
      ],
    },
    // Category 4: Timestamps
    createdDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true, // Automatically maintains updatedAt tracking flags natively in MongoDB
  },
);

module.exports = mongoose.model("Task", TaskSchema);
