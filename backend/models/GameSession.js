
const mongoose = require("mongoose");

const gameSessionSchema = new mongoose.Schema(
    {
        player: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Player",
            required: true
        },

        questionQueue: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "Question"
        }],

        currentQuestion: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Question",
            default: null
        },

        questionIndex: {
            type: Number,
            default: 0
        },

        difficulty: {
            type: String,
            enum: ["easy", "medium", "hard"],
            default: "easy"
        },

        score: {
            type: Number,
            default: 0
        },

        attempts: {
            type: Number,
            default: 0
        },

        hintsUsed: {
            type: Number,
            default: 0
        },

        cluesRevealed: {
            type: Number,
            default: 0
        },

        revealed: {
            type: [Number],
            default: []
        },

        solved: {
            type: Boolean,
            default: false
        },

        solvedCount: {
            type: Number,
            default: 0
        },

        streak: {
            type: Number,
            default: 0
        },

        bestStreak: {
            type: Number,
            default: 0
        },

        timeLeft: {
            type: Number,
            default: 60
        },

        endReason: {
            type: String,
            enum: ["time", "attempts", null],
            default: null
        },

        status: {
            type: String,
            enum: ["active", "completed"],
            default: "active"
        },

        startedAt: {
            type: Date,
            default: Date.now
        },

        completedAt: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("GameSession", gameSessionSchema);
