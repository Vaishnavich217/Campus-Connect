const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware"); // Import the guard
const Task = require("../models/Task");
const { authorizeRoles } = require("../middleware/roleMiddleware");

router.get("/", protect, async (req, res, next) => {
  try {
    const tasks = await Task.find().populate("assignedUser", "name email");
    res.status(200).json({ success: true, data: tasks });
  } catch (error) {
    next(error);
  }
});

router.post("/", protect, async (req, res, next) => {
  try {
    const { title, description, assignedUser } = req.body;
    const newTask = new Task({ title, description, assignedUser });
    await newTask.save();
    res
      .status(201)
      .json({
        success: true,
        message: "Task logged successfully",
        data: newTask,
      });
  } catch (error) {
    next(error);
  }
});

router.delete(
  "/:id",
  protect,
  authorizeRoles("Faculty", "Admin"),
  async (req, res, next) => {
    try {
      const deletedTask = await Task.findByIdAndDelete(req.params.id);

      if (!deletedTask) {
        return res
          .status(404)
          .json({
            success: false,
            message: "Target assignment task could not be isolated.",
          });
      }

      res.status(200).json({
        success: true,
        message:
          "Task allocation record scrubbed from cloud server logs successfully.",
      });
    } catch (error) {
      next(error); // Drops seamlessly into your centralized error interceptor
    }
  },
);

module.exports = router;
