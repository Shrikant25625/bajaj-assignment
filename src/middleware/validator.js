const VALID_OPERATIONS = ["fibonacci", "prime", "lcm", "hcf", "AI"];

function validateBfhlRequest(req, res, next) {
  const body = req.body;

  if (!body || typeof body !== "object" || Object.keys(body).length === 0) {
    return res.status(400).json({
      is_success: false,
      official_email:
        process.env.OFFICIAL_EMAIL ||
        "shrikant1486.be23@chitkarauniversity.edu.in",
      error: "Request body is required",
    });
  }

  const keys = Object.keys(body);

  if (keys.length !== 1) {
    return res.status(400).json({
      is_success: false,
      official_email:
        process.env.OFFICIAL_EMAIL ||
        "shrikant1486.be23@chitkarauniversity.edu.in",
      error: `Request must contain exactly one operation. Valid operations: ${VALID_OPERATIONS.join(", ")}`,
    });
  }

  const operation = keys[0];
  const value = body[operation];

  if (!VALID_OPERATIONS.includes(operation)) {
    return res.status(400).json({
      is_success: false,
      official_email:
        process.env.OFFICIAL_EMAIL ||
        "shrikant1486.be23@chitkarauniversity.edu.in",
      error: `Invalid operation '${operation}'. Valid operations: ${VALID_OPERATIONS.join(", ")}`,
    });
  }

  try {
    switch (operation) {
      case "fibonacci":
        if (!Number.isInteger(value) || value < 0) {
          throw new Error("fibonacci must be a non-negative integer");
        }
        if (value > 10000) {
          throw new Error("fibonacci value too large (max: 10000)");
        }
        break;

      case "prime":
      case "lcm":
      case "hcf":
        if (!Array.isArray(value)) {
          throw new Error(`${operation} must be an array of integers`);
        }
        if (value.length === 0) {
          throw new Error(`${operation} array cannot be empty`);
        }
        if (value.length > 1000) {
          throw new Error(`${operation} array too large (max: 1000 elements)`);
        }
        for (const num of value) {
          if (!Number.isInteger(num)) {
            throw new Error(`${operation} array must contain only integers`);
          }
        }
        break;

      case "AI":
        if (typeof value !== "string") {
          throw new Error("AI must be a question string");
        }
        if (value.trim().length === 0) {
          throw new Error("AI question cannot be empty");
        }
        if (value.length > 1000) {
          throw new Error("AI question too long (max: 1000 characters)");
        }
        break;
    }
  } catch (error) {
    return res.status(400).json({
      is_success: false,
      official_email:
        process.env.OFFICIAL_EMAIL ||
        "shrikant1486.be23@chitkarauniversity.edu.in",
      error: error.message,
    });
  }

  req.operation = operation;
  req.operationValue = value;
  next();
}

module.exports = {
  validateBfhlRequest,
};
