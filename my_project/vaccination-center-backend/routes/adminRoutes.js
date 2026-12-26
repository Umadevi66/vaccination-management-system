const express = require("express");
const {
  loginAdmin,
  logoutAdmin,
  createCenter,
  getAllCenters,
  getCenterById,
  updateCenter,
  deleteCenter,
  getAllAssignments,
} = require("../controllers/adminController");

const router = express.Router();

router.post("/login", loginAdmin);
router.post("/logout", logoutAdmin);

router.post("/centers", createCenter);
router.get("/centers", getAllCenters);
router.get("/centers/:id", getCenterById);
router.put("/centers/:id", updateCenter);
router.delete("/centers/:id", deleteCenter);

router.get("/assignments", getAllAssignments);

module.exports = router;
