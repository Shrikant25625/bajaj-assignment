const config = require("../config/config");

function errorHandler(err, req, res, next) {
  console.error("Error:", err);
  const statusCode = err.statusCode || 500;
  let errorMessage = "Internal server error";

  if (statusCode === 400) {
    errorMessage = err.message || "Bad request";
  } else if (statusCode < 500) {
    errorMessage = err.message || "Request error";
  } else if (config.nodeEnv === "development") {
    errorMessage = err.message || "Internal server error";
  }

  res.status(statusCode).json({
    is_success: false,
    official_email: config.officialEmail,
    error: errorMessage,
  });
}

function notFoundHandler(req, res) {
  res.status(404).json({
    is_success: false,
    official_email: config.officialEmail,
    error: "Endpoint not found",
  });
}

module.exports = {
  errorHandler,
  notFoundHandler,
};
