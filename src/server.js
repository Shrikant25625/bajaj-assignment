const app = require("./app");
const config = require("./config/config");

const PORT = config.port;

const server = app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════╗
║                                                       ║
║           🚀 BFHL API Server Running                 ║
║                                                       ║
║   Environment: ${config.nodeEnv.padEnd(38)}║
║   Port: ${PORT.toString().padEnd(45)}║
║   Official Email: ${config.officialEmail.padEnd(32)}║
║                                                       ║
║   Endpoints:                                          ║
║   • GET  /health     - Health check                  ║
║   • POST /bfhl       - Main operations endpoint      ║
║                                                       ║
╚═══════════════════════════════════════════════════════╝
  `);

  if (!config.geminiApiKey) {
    console.warn(
      "\n⚠️  WARNING: GEMINI_API_KEY not set. AI functionality will not work.\n",
    );
  }
});

process.on("SIGTERM", () => {
  console.log("SIGTERM signal received: closing HTTP server");
  server.close(() => {
    console.log("HTTP server closed");
    process.exit(0);
  });
});

process.on("SIGINT", () => {
  console.log("SIGINT signal received: closing HTTP server");
  server.close(() => {
    console.log("HTTP server closed");
    process.exit(0);
  });
});

process.on("uncaughtException", (error) => {
  console.error("Uncaught Exception:", error);
  process.exit(1);
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
  process.exit(1);
});

module.exports = server;
