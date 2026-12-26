// Every API in this project answers with the same JSON shape.
// Success: { success: true, message, data }
// Error:   { success: false, message }

function sendSuccess(res, statusCode, message, data = {}) {
  return res.status(statusCode).json({
    success: true,
    message: message,
    data: data,
  });
}

function sendError(res, statusCode, message) {
  return res.status(statusCode).json({
    success: false,
    message: message,
  });
}

module.exports = {
  sendSuccess,
  sendError,
};
