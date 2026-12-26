const express = require("express");
const router = express.Router();

const { getQuestions } = require("../controllers/questionController");

// Get all active questions
router.get("/", getQuestions);

module.exports = router;