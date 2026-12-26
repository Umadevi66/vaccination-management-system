const mongoose = require("mongoose");

// Classroom login only.
// The password is saved as plain text so beginners can see the check clearly.
// A real application must never store a password this way.
const adminSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "Username is required"],
      unique: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
    },
  },
  {
    timestamps: true,
    versionKey: false,
    collection: "Admin",
  }
);

module.exports = mongoose.model("Admin", adminSchema);
