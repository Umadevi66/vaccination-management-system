const express = require("express");
const {
  registerPatient,
  loginPatient,
  getDashboard,
  logoutPatient,
} = require("../controllers/patientController");

const router = express.Router();

router.post("/register", registerPatient);
router.post("/login", loginPatient);
router.get("/dashboard/:id", getDashboard);
router.post("/logout", logoutPatient);

module.exports = router;
