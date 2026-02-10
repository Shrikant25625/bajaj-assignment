const express = require("express");
const router = express.Router();
const { validateBfhlRequest } = require("../middleware/validator");
const {
  generateFibonacci,
  filterPrimes,
  calculateHCF,
  calculateLCM,
} = require("../utils/math");
const AIService = require("../services/aiService");
const config = require("../config/config");

let aiService = null;

function getAIService() {
  if (!aiService) {
    aiService = new AIService();
  }
  return aiService;
}

router.post("/", validateBfhlRequest, async (req, res, next) => {
  try {
    const { operation, operationValue } = req;
    let result;

    switch (operation) {
      case "fibonacci":
        result = generateFibonacci(operationValue);
        break;
      case "prime":
        result = filterPrimes(operationValue);
        break;
      case "lcm":
        result = calculateLCM(operationValue);
        break;
      case "hcf":
        result = calculateHCF(operationValue);
        break;
      case "AI":
        try {
          const aiServiceInstance = getAIService();
          result = await aiServiceInstance.getAnswer(operationValue);
        } catch (error) {
          return res.status(500).json({
            is_success: false,
            official_email: config.officialEmail,
            error: error.message,
          });
        }
        break;
      default:
        return res.status(400).json({
          is_success: false,
          official_email: config.officialEmail,
          error: "Invalid operation",
        });
    }

    res.status(200).json({
      is_success: true,
      official_email: config.officialEmail,
      data: result,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
