const VaccinationCenter = require("../models/VaccinationCenter");
const PatientVaccination = require("../models/PatientVaccination");
const Admin = require("../models/Admin");
const { sendSuccess, sendError } = require("../utils/response");
const {
  isValidObjectId,
  validateAdminLogin,
  validateCenter,
} = require("../utils/validate");
const { assignWaitingPatients } = require("../utils/assignCenter");

// POST /api/admin/login
// Compares username and password with the Admin collection.
// No token is created. The React page can simply remember that login worked.
async function loginAdmin(req, res, next) {
  try {
    console.log("Admin login attempted.");

    const check = validateAdminLogin(req.body);
    if (check.message) {
      return sendError(res, 400, check.message);
    }

    const admin = await Admin.findOne({ username: check.value.username });

    if (!admin || admin.password !== check.value.password) {
      console.error("Admin login failed.");
      return sendError(res, 401, "Invalid username or password");
    }

    console.log("Admin login successful.");
    return sendSuccess(res, 200, "Admin login successful", {
      username: admin.username,
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
}

// POST /api/admin/logout
// There is no session to destroy. See the comment in the response message.
function logoutAdmin(req, res) {
  console.log("Admin logout called.");
  return sendSuccess(
    res,
    200,
    "Logout successful. Clear the admin details on the frontend. This API does not use a server session.",
    {}
  );
}

// POST /api/admin/centers
async function createCenter(req, res, next) {
  try {
    const check = validateCenter(req.body, false);
    if (check.message) {
      return sendError(res, 400, check.message);
    }

    let center = await VaccinationCenter.create(check.value);

    // Patients who registered earlier with this pincode are still waiting.
    // Fill free slots with those patients. Already assigned patients stay put.
    center = await assignWaitingPatients(center);

    console.log("Vaccination center created successfully.");
    return sendSuccess(res, 201, "Vaccination center created successfully", center);
  } catch (error) {
    console.error(error);
    next(error);
  }
}

// GET /api/admin/centers
async function getAllCenters(req, res, next) {
  try {
    const centers = await VaccinationCenter.find().sort({ createdAt: -1 });
    return sendSuccess(res, 200, "Vaccination centers fetched successfully", centers);
  } catch (error) {
    console.error(error);
    next(error);
  }
}

// GET /api/admin/centers/:id
async function getCenterById(req, res, next) {
  try {
    if (!isValidObjectId(req.params.id)) {
      return sendError(res, 400, "Please provide a valid id");
    }

    const center = await VaccinationCenter.findById(req.params.id);
    if (!center) {
      return sendError(res, 404, "Vaccination center not found");
    }

    return sendSuccess(res, 200, "Vaccination center fetched successfully", center);
  } catch (error) {
    console.error(error);
    next(error);
  }
}

// PUT /api/admin/centers/:id
// A pincode change does not move patients who are already assigned.
// After the save, waiting patients of the center's current pincode may take free slots.
async function updateCenter(req, res, next) {
  try {
    if (!isValidObjectId(req.params.id)) {
      return sendError(res, 400, "Please provide a valid id");
    }

    const check = validateCenter(req.body, true);
    if (check.message) {
      return sendError(res, 400, check.message);
    }

    const center = await VaccinationCenter.findById(req.params.id);
    if (!center) {
      return sendError(res, 404, "Vaccination center not found");
    }

    const fields = Object.keys(check.value);
    for (const field of fields) {
      center[field] = check.value[field];
    }

    await center.save();
    const updatedCenter = await assignWaitingPatients(center);

    console.log("Vaccination center updated successfully.");
    return sendSuccess(
      res,
      200,
      "Vaccination center updated successfully",
      updatedCenter
    );
  } catch (error) {
    console.error(error);
    next(error);
  }
}

// DELETE /api/admin/centers/:id
// Marks linked assignments as Cancelled and clears the center id.
// If another center has the same pincode and free slots, waiting patients
// can be placed there. People already assigned to a different center are not moved.
async function deleteCenter(req, res, next) {
  try {
    if (!isValidObjectId(req.params.id)) {
      return sendError(res, 400, "Please provide a valid id");
    }

    const center = await VaccinationCenter.findById(req.params.id);
    if (!center) {
      return sendError(res, 404, "Vaccination center not found");
    }

    const pincode = center.pincode;
    const assignments = await PatientVaccination.find({
      vaccinationCenterId: center._id,
    });

    let cancelledAssignments = 0;

    for (const assignment of assignments) {
      if (assignment.status === "Assigned") {
        assignment.status = "Cancelled";
        cancelledAssignments = cancelledAssignments + 1;
      }
      assignment.vaccinationCenterId = null;
      await assignment.save();
    }

    await center.deleteOne();
    console.log("Vaccination center deleted successfully.");
    console.log("Related assignments cancelled: " + cancelledAssignments);

    const anotherCenter = await VaccinationCenter.findOne({
      pincode: pincode,
      availableSlots: { $gt: 0 },
    }).sort({ createdAt: 1 });

    if (anotherCenter) {
      await assignWaitingPatients(anotherCenter);
    }

    return sendSuccess(
      res,
      200,
      "Vaccination center deleted successfully. Related patient assignments were cancelled.",
      { cancelledAssignments: cancelledAssignments }
    );
  } catch (error) {
    console.error(error);
    next(error);
  }
}

// GET /api/admin/assignments
// populate() replaces the stored ids with the patient and center documents.
async function getAllAssignments(req, res, next) {
  try {
    const rows = await PatientVaccination.find()
      .populate("patientId", "name email age city pincode")
      .populate(
        "vaccinationCenterId",
        "centerName address city pincode vaccineName vaccinationDate reportingTime"
      )
      .sort({ createdAt: -1 });

    const assignments = rows.map(shapeAssignment);

    return sendSuccess(res, 200, "Assignments fetched successfully", assignments);
  } catch (error) {
    console.error(error);
    next(error);
  }
}

function shapeAssignment(row) {
  const patient = row.patientId;
  const center = row.vaccinationCenterId;

  return {
    assignmentId: row._id,
    status: row.status,
    assignedDate: row.assignedDate,
    patient: patient
      ? {
          _id: patient._id,
          name: patient.name,
          email: patient.email,
          age: patient.age,
          city: patient.city,
          pincode: patient.pincode,
        }
      : null,
    vaccinationCenter: center
      ? {
          _id: center._id,
          centerName: center.centerName,
          address: center.address,
          city: center.city,
          pincode: center.pincode,
          vaccineName: center.vaccineName,
          vaccinationDate: center.vaccinationDate,
          reportingTime: center.reportingTime,
        }
      : null,
  };
}

module.exports = {
  loginAdmin,
  logoutAdmin,
  createCenter,
  getAllCenters,
  getCenterById,
  updateCenter,
  deleteCenter,
  getAllAssignments,
};
