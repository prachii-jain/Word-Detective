const Question = require("../models/Question");

// Get all active questions
const getQuestions = async (req, res) => {
    try {
        const questions = await Question.find({ isActive: true })
            .select("-answer")
            .sort({ createdAt: 1 });

        res.status(200).json({
            success: true,
            count: questions.length,
            questions
        });

    } catch (error) {
        console.error("Get Questions Error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to fetch questions"
        });
    }
};

module.exports = { getQuestions };