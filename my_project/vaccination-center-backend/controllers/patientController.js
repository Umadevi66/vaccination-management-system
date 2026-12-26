const Patient = require("../models/Patient");
const PatientVaccination = require("../models/PatientVaccination");
// Register this model so populate() can load the center on the dashboard.
require("../models/VaccinationCenter");
const { sendSuccess, sendError } = require("../utils/response");
const {
  isValidObjectId,
  validatePatientLogin,
  validatePatientRegistration,
} = require("../utils/validate");
const { assignCenterToPatient } = require("../utils/assignCenter");

// POST /api/patients/register
// Saves the patient even when no center matches the pincode.
async function registerPatient(req, res, next) {
  try {
    console.log("Patient registration attempted.");

    const check = validatePatientRegistration(req.body);
    if (check.message) {
      return sendError(res, 400, check.message);
    }

    const existingPatient = await Patient.findOne({ email: check.value.email });
    if (existingPatient) {
      return sendError(res, 409, "Email is already registered");
    }

    const patient = await Patient.create(check.value);
    console.log("Patient registration successful.");

    const result = await assignCenterToPatient(patient);

    if (!result || !result.center) {
      return sendSuccess(
        res,
        201,
        "Registration successful, but no vaccination center is currently available for your pincode.",
        {
          patient: patient.toSafeObject(),
          vaccinationCenter: null,
          assignment: null,
        }
      );
    }

    return sendSuccess(
      res,
      201,
      "Registration successful. You have been assigned to a vaccination center.",
      {
        patient: patient.toSafeObject(),
        vaccinationCenter: result.center,
        assignment: {
          _id: result.assignment._id,
          status: result.assignment.status,
          assignedDate: result.assignment.assignedDate,
        },
      }
    );
  } catch (error) {
    console.error(error);
    next(error);
  }
}

// POST /api/patients/login
async function loginPatient(req, res, next) {
  try {
    console.log("Patient login attempted.");

    const check = validatePatientLogin(req.body);
    if (check.message) {
      return sendError(res, 400, check.message);
    }

    const patient = await Patient.findOne({ email: check.value.email });

    // Same message for a missing email and a wrong password.
    // We do not tell the caller which one failed.
    if (!patient || patient.password !== check.value.password) {
      console.error("Patient login failed.");
      return sendError(res, 401, "Invalid email or password");
    }

    console.log("Patient login successful.");
    return sendSuccess(res, 200, "Login successful", patient.toSafeObject());
  } catch (error) {
    console.error(error);
    next(error);
  }
}

// GET /api/patients/dashboard/:id
async function getDashboard(req, res, next) {
  try {
    if (!isValidObjectId(req.params.id)) {
      return sendError(res, 400, "Please provide a valid id");
    }

    const patient = await Patient.findById(req.params.id);
    if (!patient) {
      return sendError(res, 404, "Patient not found");
    }

    const assignment = await PatientVaccination.findOne({
      patientId: patient._id,
      status: "Assigned",
    }).populate("vaccinationCenterId");

    const center = assignment ? assignment.vaccinationCenterId : null;

    if (!center) {
      return sendSuccess(res, 200, "No vaccination center is assigned yet", {
        patient: patient.toSafeObject(),
        vaccinationCenter: null,
        assignmentStatus: null,
      });
    }

    return sendSuccess(res, 200, "Dashboard fetched successfully", {
      patient: patient.toSafeObject(),
      assignmentStatus: assignment.status,
      vaccinationCenter: {
        _id: center._id,
        centerName: center.centerName,
        address: center.address,
        city: center.city,
        pincode: center.pincode,
        vaccineName: center.vaccineName,
        vaccinationDate: center.vaccinationDate,
        reportingTime: center.reportingTime,
      },
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
}

// POST /api/patients/logout
// This project does not use JWT or sessions.
// Logout is a practice endpoint. The React app should delete the saved patient.
function logoutPatient(req, res) {
  console.log("Patient logout called.");
  return sendSuccess(
    res,
    200,
    "Logout successful. Clear the patient details on the frontend. This API does not use a server session.",
    {}
  );
}

module.exports = {
  registerPatient,
  loginPatient,
  getDashboard,
  logoutPatient,
};
