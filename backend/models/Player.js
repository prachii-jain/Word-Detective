const mongoose = require("mongoose");

const playerSchema = new mongoose.Schema(
    {
        nickname: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 20
        },

        totalScore: {
            type: Number,
            default: 0
        },

        gamesPlayed: {
            type: Number,
            default: 0
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Player", playerSchema);