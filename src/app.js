const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const config = require("./config/config");
const { errorHandler, notFoundHandler } = require("./middleware/errorHandler");
const bfhlRoutes = require("./routes/bfhl.routes");
const healthRoutes = require("./routes/health.routes");

const app = express();

app.use(helmet());
app.use(cors());

const limiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  message: {
    is_success: false,
    official_email: config.officialEmail,
    error: "Too many requests, please try again later",
  },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

if (config.nodeEnv === "development") {
  app.use(morgan("dev"));
} else {
  app.use(morgan("combined"));
}

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

app.use("/bfhl", bfhlRoutes);
app.use("/health", healthRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: config.officialEmail,
    message: "BFHL API is running",
    endpoints: {
      health: "GET /health",
      bfhl: "POST /bfhl",
    },
  });
});

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
