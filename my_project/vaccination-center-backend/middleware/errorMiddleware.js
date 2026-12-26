// Last stop for errors that controllers pass with next(error).
// The terminal shows the real error. The browser gets a short JSON message.

function errorMiddleware(err, req, res, next) {
  console.error(err);

  // express.json throws this when the body is not valid JSON.
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON body",
    });
  }

  if (err.name === "ValidationError") {
    const firstError = Object.values(err.errors)[0];
    return res.status(400).json({
      success: false,
      message: firstError ? firstError.message : "Validation failed",
    });
  }

  // MongoDB uses code 11000 when a unique field, such as email, is repeated.
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0];
    const message =
      field === "email"
        ? "Email is already registered"
        : "This value is already saved";

    return res.status(409).json({
      success: false,
      message: message,
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid id",
    });
  }

  return res.status(500).json({
    success: false,
    message: "Something went wrong",
  });
}

module.exports = errorMiddleware;
