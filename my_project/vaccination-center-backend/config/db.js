const mongoose = require("mongoose");
const Admin = require("../models/Admin");

// Opens the link to MongoDB. The address comes from the .env file.
async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.error("MONGODB_URI is missing in the .env file.");
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    console.log("MongoDB connected successfully.");
  } catch (error) {
    console.error("MongoDB connection failed.");
    console.error(error.message);
    process.exit(1);
  }
}

// Creates the classroom admin the first time the server starts.
// Username: admin
// Password: admin123
// If the admin is already in the database, we leave that record as it is.
async function seedDefaultAdmin() {
  const existingAdmin = await Admin.findOne({ username: "admin" });

  if (existingAdmin) {
    console.log("Default admin already exists.");
    return;
  }

  await Admin.create({
    username: "admin",
    password: "admin123",
  });

  console.log("Default admin created. Log in with username: admin");
}

module.exports = {
  connectDB,
  seedDefaultAdmin,
};
