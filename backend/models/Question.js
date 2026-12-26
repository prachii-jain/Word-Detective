
const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
    {
        answer: {
            type: String,
            required: true,
            trim: true,
            uppercase: true
        },
        clues: {
            type: [String],
            required: true,
            validate: {
                validator: function (clues) {
                    return clues.length === 3 &&
                        clues.every(clue => clue.trim().length > 0);
                },
                message: "Each question must have exactly 3 clues."
            }
        },
        difficulty: {
            type: String,
            enum: ["easy", "medium", "hard"],
            required: true
        },
        isActive: {
            type: Boolean,
            default: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Question", questionSchema);
