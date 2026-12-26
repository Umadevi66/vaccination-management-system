const mongoose = require("mongoose");

function isBlank(value) {
  return (
    value === undefined ||
    value === null ||
    (typeof value === "string" && value.trim() === "")
  );
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim() !== "";
}

function isJsonObject(body) {
  return body && typeof body === "object" && !Array.isArray(body);
}

// React form boxes often send numbers as text. Accept both "21" and 21.
// Reject true/false, because Number(true) is 1 and that would be a bad age.
function readNumber(value) {
  if (typeof value === "boolean" || value === null || value === undefined) {
    return NaN;
  }
  if (typeof value === "number") {
    return value;
  }
  if (typeof value === "string" && value.trim() !== "") {
    return Number(value.trim());
  }
  return NaN;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

// Pincode must stay a string. A JSON number cannot keep a leading zero.
function pincodeError(pincode) {
  if (typeof pincode !== "string") {
    return "Pincode must be a 6 digit string. Send it in quotes so leading zeros are kept.";
  }
  if (!/^[0-9]{6}$/.test(pincode.trim())) {
    return "Pincode must be a 6 digit string.";
  }
  return "";
}

// MongoDB ids are 24 hex characters. This rejects short or junk ids early.
function isValidObjectId(id) {
  if (typeof id !== "string" || !mongoose.Types.ObjectId.isValid(id)) {
    return false;
  }
  return String(new mongoose.Types.ObjectId(id)) === id;
}

function validateAdminLogin(body) {
  if (!isJsonObject(body)) {
    return { message: "Request body must be a JSON object" };
  }
  if (!isNonEmptyString(body.username)) {
    return { message: "Username is required" };
  }
  if (typeof body.password !== "string" || body.password === "") {
    return { message: "Password is required" };
  }
  return {
    value: {
      username: body.username.trim(),
      password: body.password,
    },
  };
}

function validatePatientLogin(body) {
  if (!isJsonObject(body)) {
    return { message: "Request body must be a JSON object" };
  }
  if (isBlank(body.email)) {
    return { message: "Email is required" };
  }
  if (typeof body.email !== "string" || !isValidEmail(body.email)) {
    return { message: "Email format is not valid" };
  }
  if (typeof body.password !== "string" || body.password === "") {
    return { message: "Password is required" };
  }
  return {
    value: {
      email: body.email.trim().toLowerCase(),
      password: body.password,
    },
  };
}

function validatePatientRegistration(body) {
  if (!isJsonObject(body)) {
    return { message: "Request body must be a JSON object" };
  }
  if (!isNonEmptyString(body.name)) {
    return { message: "Name is required" };
  }
  if (isBlank(body.email)) {
    return { message: "Email is required" };
  }
  if (typeof body.email !== "string" || !isValidEmail(body.email)) {
    return { message: "Email format is not valid" };
  }
  if (typeof body.password !== "string" || body.password === "") {
    return { message: "Password is required" };
  }

  const age = readNumber(body.age);
  if (!Number.isInteger(age) || age <= 0) {
    return { message: "Age must be a positive whole number" };
  }
  if (!isNonEmptyString(body.gender)) {
    return { message: "Gender is required" };
  }

  const height = readNumber(body.height);
  if (Number.isNaN(height) || height <= 0) {
    return { message: "Height must be a positive number" };
  }

  const weight = readNumber(body.weight);
  if (Number.isNaN(weight) || weight <= 0) {
    return { message: "Weight must be a positive number" };
  }
  if (!isNonEmptyString(body.city)) {
    return { message: "City is required" };
  }

  const pinMessage = pincodeError(body.pincode);
  if (pinMessage) {
    return { message: pinMessage };
  }

  return {
    value: {
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
      age: age,
      gender: body.gender.trim(),
      height: height,
      weight: weight,
      city: body.city.trim(),
      pincode: body.pincode.trim(),
      password: body.password,
    },
  };
}

const CENTER_FIELDS = [
  "centerName",
  "address",
  "city",
  "pincode",
  "vaccineName",
  "vaccinationDate",
  "reportingTime",
  "availableSlots",
  "description",
];

// partial = false means create: every main field is required.
// partial = true means update: only the fields sent in the body are checked.
function validateCenter(body, partial) {
  if (!isJsonObject(body)) {
    return { message: "Request body must be a JSON object" };
  }

  const hasAnyField = CENTER_FIELDS.some(function (field) {
    return Object.prototype.hasOwnProperty.call(body, field);
  });

  if (partial && !hasAnyField) {
    return { message: "Please send at least one field to update" };
  }

  const value = {};

  function needed(field) {
    if (partial) {
      return Object.prototype.hasOwnProperty.call(body, field);
    }
    return true;
  }

  if (needed("centerName")) {
    if (!isNonEmptyString(body.centerName)) {
      return { message: "Center name is required" };
    }
    value.centerName = body.centerName.trim();
  }

  if (needed("address")) {
    if (!isNonEmptyString(body.address)) {
      return { message: "Address is required" };
    }
    value.address = body.address.trim();
  }

  if (needed("city")) {
    if (!isNonEmptyString(body.city)) {
      return { message: "City is required" };
    }
    value.city = body.city.trim();
  }

  if (needed("pincode")) {
    const pinMessage = pincodeError(body.pincode);
    if (pinMessage) {
      return { message: pinMessage };
    }
    value.pincode = body.pincode.trim();
  }

  if (needed("vaccineName")) {
    if (!isNonEmptyString(body.vaccineName)) {
      return { message: "Vaccine name is required" };
    }
    value.vaccineName = body.vaccineName.trim();
  }

  if (needed("vaccinationDate")) {
    if (isBlank(body.vaccinationDate)) {
      return { message: "Vaccination date is required" };
    }
    const date = new Date(body.vaccinationDate);
    if (Number.isNaN(date.getTime())) {
      return { message: "Vaccination date is not valid" };
    }
    value.vaccinationDate = date;
  }

  if (needed("reportingTime")) {
    if (!isNonEmptyString(body.reportingTime)) {
      return { message: "Reporting time is required" };
    }
    value.reportingTime = body.reportingTime.trim();
  }

  if (needed("availableSlots")) {
    const slots = readNumber(body.availableSlots);
    if (!Number.isInteger(slots) || slots < 0) {
      return { message: "Available slots must be a whole number, 0 or more" };
    }
    value.availableSlots = slots;
  }

  if (needed("description")) {
    if (body.description === undefined || body.description === null) {
      value.description = "";
    } else if (typeof body.description !== "string") {
      return { message: "Description must be text" };
    } else {
      value.description = body.description.trim();
    }
  } else if (!partial) {
    value.description = "";
  }

  return { value: value };
}

module.exports = {
  isValidObjectId,
  validateAdminLogin,
  validatePatientLogin,
  validatePatientRegistration,
  validateCenter,
};
