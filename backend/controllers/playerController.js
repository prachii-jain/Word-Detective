
const Player = require("../models/Player");

// Create a new player or find an existing player
const createPlayer = async (req, res) => {
    try {
        const { nickname } = req.body;

        if (!nickname || nickname.trim().length < 2) {
            return res.status(400).json({
                success: false,
                message: "Nickname must be at least 2 characters long"
            });
        }

        if (nickname.trim().length > 20) {
            return res.status(400).json({
                success: false,
                message: "Nickname cannot exceed 20 characters"
            });
        }

        let player = await Player.findOne({
            nickname: nickname.trim()
        });

        if (!player) {
            player = await Player.create({
                nickname: nickname.trim()
            });
        }

        return res.status(200).json({
            success: true,
            message: "Player ready!",
            player: {
                id: player._id,
                nickname: player.nickname,
                totalScore: player.totalScore,
                gamesPlayed: player.gamesPlayed
            }
        });

    } catch (error) {
        console.error("Create Player Error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error while creating player"
        });
    }
};

// Get player statistics
const getPlayerStats = async (req, res) => {
    try {
        const player = await Player.findById(
            req.params.playerId
        );

        if (!player) {
            return res.status(404).json({
                success: false,
                message: "Player not found."
            });
        }

        return res.status(200).json({
            success: true,
            player: {
                id: player._id,
                nickname: player.nickname,
                totalScore: player.totalScore,
                gamesPlayed: player.gamesPlayed
            }
        });

    } catch (error) {
        console.error("Get Player Stats Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch player statistics."
        });
    }
};

module.exports = {
    createPlayer,
    getPlayerStats
};
