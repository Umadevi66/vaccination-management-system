const mongoose = require("mongoose");

// A person who registers for vaccination.
// Password is plain text for this classroom project only.
// Do not copy this pattern into a real app, and do not send password in API responses.
const patientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
    },
    gender: {
      type: String,
      required: [true, "Gender is required"],
      trim: true,
    },
    height: {
      type: Number,
      required: [true, "Height is required"],
    },
    weight: {
      type: Number,
      required: [true, "Weight is required"],
    },
    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
    },
    // String, not Number, so a pincode like 050001 keeps the first zero.
    pincode: {
      type: String,
      required: [true, "Pincode is required"],
      trim: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    collection: "Patient",
  }
);

// A copy of the patient that is safe to send to React.
// The password is left out on purpose.
patientSchema.methods.toSafeObject = function toSafeObject() {
  return {
    _id: this._id,
    name: this.name,
    email: this.email,
    age: this.age,
    gender: this.gender,
    height: this.height,
    weight: this.weight,
    city: this.city,
    pincode: this.pincode,
  };
};

module.exports = mongoose.model("Patient", patientSchema);
