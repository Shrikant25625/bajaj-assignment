const express = require("express");
const router = express.Router();
const config = require("../config/config");

router.get("/", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: config.officialEmail,
  });
});

module.exports = router;
