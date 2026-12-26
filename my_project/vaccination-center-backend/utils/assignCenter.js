const Patient = require("../models/Patient");
const VaccinationCenter = require("../models/VaccinationCenter");
const PatientVaccination = require("../models/PatientVaccination");

// Assignment rule, in simple words:
// 1. Look only at centers whose pincode is exactly the same as the patient's pincode.
// 2. The center must still have availableSlots greater than 0.
// 3. If more than one center matches, pick the one that was created first.
// 4. A patient may have only one row with status "Assigned".
// 5. Changing a center's pincode must not move people who are already assigned.

async function findActiveAssignment(patientId) {
  return PatientVaccination.findOne({
    patientId: patientId,
    status: "Assigned",
  });
}

// Used when a patient registers.
// Returns { assignment, center } or null when no center can take this pincode.
async function assignCenterToPatient(patient) {
  const alreadyActive = await findActiveAssignment(patient._id);

  if (alreadyActive) {
    const existingCenter = await VaccinationCenter.findById(
      alreadyActive.vaccinationCenterId
    );
    return {
      assignment: alreadyActive,
      center: existingCenter,
    };
  }

  const center = await VaccinationCenter.findOne({
    pincode: patient.pincode,
    availableSlots: { $gt: 0 },
  }).sort({ createdAt: 1 });

  if (!center) {
    console.log(
      "No vaccination center is available for pincode " + patient.pincode
    );
    return null;
  }

  const assignment = await PatientVaccination.create({
    patientId: patient._id,
    vaccinationCenterId: center._id,
    assignedDate: new Date(),
    status: "Assigned",
  });

  center.availableSlots = center.availableSlots - 1;
  await center.save();

  console.log("Patient assigned to vaccination center.");
  console.log(patient.email + " -> " + center.centerName);

  return {
    assignment: assignment,
    center: center,
  };
}

// Used after a center is created, updated, or after another center is deleted.
// Gives free slots to patients with the same pincode who are not currently assigned.
// Patients who already have status "Assigned" are left where they are.
async function assignWaitingPatients(center) {
  const waitingPatients = await Patient.find({ pincode: center.pincode }).sort({
    createdAt: 1,
  });

  for (const patient of waitingPatients) {
    if (center.availableSlots <= 0) {
      break;
    }

    const alreadyActive = await findActiveAssignment(patient._id);
    if (alreadyActive) {
      continue;
    }

    await PatientVaccination.create({
      patientId: patient._id,
      vaccinationCenterId: center._id,
      assignedDate: new Date(),
      status: "Assigned",
    });

    center.availableSlots = center.availableSlots - 1;

    console.log("Patient assigned to vaccination center.");
    console.log(patient.email + " -> " + center.centerName);
  }

  await center.save();
  return center;
}

module.exports = {
  assignCenterToPatient,
  assignWaitingPatients,
};
