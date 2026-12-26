const mongoose = require("mongoose");

// This collection joins one patient to one vaccination center.
// It is the link between the Patient collection and the VaccinationCenter collection.
const patientVaccinationSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: [true, "Patient is required"],
    },
    // This is cleared when the center is deleted.
    // A missing center must not leave a broken id behind.
    vaccinationCenterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "VaccinationCenter",
      default: null,
    },
    assignedDate: {
      type: Date,
      default: Date.now,
    },
    // Assigned = current center. Completed and Cancelled are not active.
    status: {
      type: String,
      enum: ["Assigned", "Completed", "Cancelled"],
      default: "Assigned",
    },
  },
  {
    timestamps: true,
    versionKey: false,
    collection: "PatientVaccination",
  }
);

module.exports = mongoose.model("PatientVaccination", patientVaccinationSchema);
