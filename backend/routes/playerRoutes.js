
const express = require("express");
const router = express.Router();

const {
    createPlayer,
    getPlayerStats
} = require("../controllers/playerController");

router.post("/", createPlayer);

router.get("/:playerId", getPlayerStats);

module.exports = router;
