const mongoose = require("mongoose");

// One place where people can receive a vaccine.
// availableSlots is how many more patients this center can still take.
const vaccinationCenterSchema = new mongoose.Schema(
  {
    centerName: {
      type: String,
      required: [true, "Center name is required"],
      trim: true,
    },
    address: {
      type: String,
      required: [true, "Address is required"],
      trim: true,
    },
    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
    },
    pincode: {
      type: String,
      required: [true, "Pincode is required"],
      trim: true,
    },
    vaccineName: {
      type: String,
      required: [true, "Vaccine name is required"],
      trim: true,
    },
    vaccinationDate: {
      type: Date,
      required: [true, "Vaccination date is required"],
    },
    reportingTime: {
      type: String,
      required: [true, "Reporting time is required"],
      trim: true,
    },
    availableSlots: {
      type: Number,
      required: [true, "Available slots are required"],
      min: [0, "Available slots cannot be negative"],
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    collection: "VaccinationCenter",
  }
);

module.exports = mongoose.model("VaccinationCenter", vaccinationCenterSchema);
