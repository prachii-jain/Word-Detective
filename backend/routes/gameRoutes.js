
const express = require("express");
const router = express.Router();

const {
    startGame,
    submitAnswer,
    useGameHint,
    nextQuestion,
    completeGame,
    getGameSession
} = require("../controllers/gameController");

// Start a new game
router.post("/start", startGame);

// Get game session details
router.get("/:sessionId", getGameSession);

// Submit an answer
router.post("/:sessionId/answer", submitAnswer);

// Move to next question
router.post("/:sessionId/next", nextQuestion);

// Use a hint
router.post("/:sessionId/hint", useGameHint);

// Complete a game
router.post("/:sessionId/complete", completeGame);

module.exports = router;
