const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const { connectDB, seedDefaultAdmin } = require("./config/db");
const adminRoutes = require("./routes/adminRoutes");
const patientRoutes = require("./routes/patientRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

dotenv.config();

const app = express();

// Lets a React app on another port call this API.
app.use(cors());

// Reads JSON from the request body and puts it in req.body.
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Vaccination Center API is running",
    data: {},
  });
});

// Route map:
// /api/admin/login
// /api/admin/logout
// /api/admin/centers
// /api/admin/centers/:id
// /api/admin/assignments
// /api/patients/register
// /api/patients/login
// /api/patients/dashboard/:id
// /api/patients/logout
app.use("/api/admin", adminRoutes);
app.use("/api/patients", patientRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

app.use(errorMiddleware);

async function startServer() {
  await connectDB();
  await seedDefaultAdmin();

  const port = process.env.PORT || 5000;
  const server = app.listen(port, function () {
    console.log("Server started successfully.");
    console.log("Open http://localhost:" + port);
  });

  server.on("error", function (error) {
    console.error("Server failed to start.");
    console.error(error.message);
    process.exit(1);
  });
}

startServer();
