const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Question = require("./models/Question");
const { QUESTIONS } = require("../src/data/questions");

dotenv.config();

const seedQuestions = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected");

        await Question.deleteMany({});

        const questions = QUESTIONS.map(({ answer, clues, difficulty }) => ({
            answer,
            clues,
            difficulty,
            isActive: true
        }));

        await Question.insertMany(questions);

        console.log(`${questions.length} questions inserted successfully!`);
    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

seedQuestions();
