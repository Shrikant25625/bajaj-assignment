require("dotenv").config();

const config = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  geminiApiKey: process.env.GEMINI_API_KEY,
  officialEmail:
    process.env.OFFICIAL_EMAIL || "shrikant1486.be23@chitkarauniversity.edu.in",
  rateLimit: {
    windowMs: 15 * 60 * 1000,
    max: 100,
  },
};

if (!config.geminiApiKey) {
  console.warn("WARNING: GEMINI_API_KEY not set. AI functionality will fail.");
}

module.exports = config;
