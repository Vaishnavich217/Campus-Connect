const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  // Category 1: User Identity
  name: {
    type: String,
    required: [true, "Name field is required."],
    trim: true,
  },
  // Category 2: Profile Details
  email: {
    type: String,
    required: [true, "University email is required."],
    unique: true,
    lowercase: true,
    trim: true,
    match: [
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      "Please provide a valid email format.",
    ],
  },
  department: {
    type: String,
    default: "General Academic",
  },
  // Category 3: Authentication Information
  password: {
    type: String,
    required: [true, "Secure password storage string is mandatory."],
    minlength: [6, "Password must be at least 6 characters."],
  },
  // Category 4: System Roles
  role: {
    type: String,
    enum: ["Student", "Faculty", "Admin"],
    default: "Student",
  },
  // Timestamps
  registrationDate: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("User", UserSchema);
