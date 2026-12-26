
const GameSession = require("../models/GameSession");
const Question = require("../models/Question");
const Player = require("../models/Player");

const SETTINGS = {
    easy: { time: 60, attempts: 5 },
    medium: { time: 45, attempts: 4 },
    hard: { time: 30, attempts: 3 }
};

const POINTS = {
    CORRECT: 100,
    WRONG: 10,
    HINT: 20,
    STREAK_STEP: 25,
    STREAK_CAP: 100
};

const normalizeAnswer = (value) =>
    String(value ?? "").trim().replace(/\s+/g, " ").toUpperCase();

const streakBonus = (streak) =>
    streak < 2
        ? 0
        : Math.min(
            (streak - 1) * POINTS.STREAK_STEP,
            POINTS.STREAK_CAP
        );

const finalizeGame = async (sessionId, endReason = null) => {
    const completedSession = await GameSession.findOneAndUpdate(
        { _id: sessionId, status: "active" },
        {
            $set: {
                status: "completed",
                completedAt: new Date(),
                endReason
            }
        },
        { new: true }
    );

    if (completedSession) {
        await Player.findByIdAndUpdate(completedSession.player, {
            $inc: {
                totalScore: completedSession.score,
                gamesPlayed: 1
            }
        });
    }

    return completedSession;
};

// Get game session
const getGameSession = async (req, res) => {
    try {
        const session = await GameSession.findById(req.params.sessionId);

        if (!session) {
            return res.status(404).json({
                success: false,
                message: "Game session not found."
            });
        }

        const question = await Question.findById(session.currentQuestion);

        if (!question) {
            return res.status(404).json({
                success: false,
                message: "Current question not found."
            });
        }

        return res.json({
            success: true,
            status: session.status,
            difficulty: session.difficulty,
            score: session.score,
            attempts: session.attempts,
            timeLeft: session.timeLeft,
            hintsUsed: session.hintsUsed,
            revealed: session.revealed,
            solved: session.solved,
            solvedCount: session.solvedCount,
            streak: session.streak,
            bestStreak: session.bestStreak,
            questionIndex: session.questionIndex,
            totalQuestions: session.questionQueue.length,
            cluesRevealed: session.cluesRevealed,
            question: {
                id: question._id,
                clues: question.clues,
                difficulty: question.difficulty,
                answerLength: question.answer.length
            }
        });
    } catch (error) {
        console.error("Get Game Session Error:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to fetch game session."
        });
    }
};

// Start a new game
const startGame = async (req, res) => {
    try {
        const { playerId, difficulty } = req.body;

        if (!playerId || !SETTINGS[difficulty]) {
            return res.status(400).json({
                success: false,
                message: "Valid playerId and difficulty are required."
            });
        }

        const player = await Player.findById(playerId);

        if (!player) {
            return res.status(404).json({
                success: false,
                message: "Player not found."
            });
        }

        const questions = await Question.aggregate([
            { $match: { difficulty, isActive: true } },
            { $sample: { size: 1000 } }
        ]);

        if (!questions.length) {
            return res.status(404).json({
                success: false,
                message: "No questions available."
            });
        }

        const session = await GameSession.create({
            player: playerId,
            questionQueue: questions.map(q => q._id),
            currentQuestion: questions[0]._id,
            difficulty,
            attempts: SETTINGS[difficulty].attempts,
            timeLeft: SETTINGS[difficulty].time
        });

        return res.status(201).json({
            success: true,
            sessionId: session._id,
            totalQuestions: questions.length,
            question: {
                id: questions[0]._id,
                clues: questions[0].clues,
                difficulty: questions[0].difficulty,
                answerLength: questions[0].answer.length
            },
            timeLeft: session.timeLeft,
            attempts: session.attempts
        });
    } catch (error) {
        console.error("Start Game Error:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to start game."
        });
    }
};

// Submit an answer
const submitAnswer = async (req, res) => {
    try {
        const { sessionId } = req.params;
        const { answer } = req.body;

        const session = await GameSession.findById(sessionId);

        if (!session || session.status !== "active") {
            return res.status(404).json({
                success: false,
                message: "Active game session not found."
            });
        }

        if (session.solved) {
            return res.status(409).json({
                success: false,
                message: "This question is already solved."
            });
        }

        if (!normalizeAnswer(answer)) {
            return res.status(400).json({
                success: false,
                message: "Please enter an answer."
            });
        }

        const question = await Question.findById(session.currentQuestion);

        if (!question) {
            return res.status(404).json({
                success: false,
                message: "Question not found."
            });
        }

        // Correct answer
        if (normalizeAnswer(answer) === normalizeAnswer(question.answer)) {
            session.streak += 1;
            session.bestStreak = Math.max(session.bestStreak, session.streak);
            session.solvedCount += 1;
            session.solved = true;

            const bonus = streakBonus(session.streak);
            const gained = POINTS.CORRECT + bonus;

            session.score += gained;

            await session.save();

            return res.json({
                success: true,
                correct: true,
                message: "Case solved!",
                answer: question.answer,
                gained,
                bonus,
                score: session.score,
                streak: session.streak,
                bestStreak: session.bestStreak,
                solvedCount: session.solvedCount
            });
        }

        // Wrong answer
        session.attempts = Math.max(0, session.attempts - 1);
        session.score = Math.max(0, session.score - POINTS.WRONG);
        session.streak = 0;

        await session.save();

        if (session.attempts === 0) {
            await finalizeGame(session._id, "attempts");

            return res.json({
                success: true,
                correct: false,
                message: "Out of attempts. Game over!",
                answer: question.answer,
                attempts: 0,
                score: session.score,
                status: "completed"
            });
        }

        return res.json({
            success: true,
            correct: false,
            message: "Wrong answer. Try again.",
            attempts: session.attempts,
            score: session.score,
            status: session.status
        });
    } catch (error) {
        console.error("Submit Answer Error:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to submit answer."
        });
    }
};

// Use a hint
const useGameHint = async (req, res) => {
    try {
        const session = await GameSession.findById(req.params.sessionId);

        if (!session || session.status !== "active") {
            return res.status(404).json({
                success: false,
                message: "Active session not found."
            });
        }

        if (session.solved) {
            return res.status(400).json({
                success: false,
                message: "This question is already solved."
            });
        }

        if (session.hintsUsed >= 2) {
            return res.status(400).json({
                success: false,
                message: "No hints left."
            });
        }

        const question = await Question.findById(session.currentQuestion);

        if (!question) {
            return res.status(404).json({
                success: false,
                message: "Question not found."
            });
        }

        const hidden = [...question.answer]
            .map((_, i) => i)
            .filter(i => !session.revealed.includes(i));

        if (hidden.length <= 1) {
            return res.status(400).json({
                success: false,
                message: "Only one letter is left."
            });
        }

        const pick = hidden[Math.floor(Math.random() * hidden.length)];

        session.revealed.push(pick);
        session.hintsUsed += 1;
        session.score = Math.max(0, session.score - POINTS.HINT);

        await session.save();

        return res.json({
            success: true,
            revealed: pick,
            letter: question.answer[pick],
            score: session.score,
            hintsUsed: session.hintsUsed
        });
    } catch (error) {
        console.error("Hint Error:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to use hint."
        });
    }
};

// Load next question
const nextQuestion = async (req, res) => {
    try {
        const session = await GameSession.findById(req.params.sessionId);

        if (!session || session.status !== "active") {
            return res.status(404).json({
                success: false,
                message: "Active game session not found."
            });
        }

        if (!session.solved) {
            return res.status(400).json({
                success: false,
                message: "Solve the current question first."
            });
        }

        const nextIndex = session.questionIndex + 1;

        if (nextIndex >= session.questionQueue.length) {
            const completedSession = await finalizeGame(session._id);

            return res.json({
                success: true,
                won: true,
                message: "All mysteries solved!",
                score: completedSession
                    ? completedSession.score
                    : session.score
            });
        }

        const nextId = session.questionQueue[nextIndex];
        const question = await Question.findById(nextId);

        if (!question) {
            return res.status(404).json({
                success: false,
                message: "Next question not found."
            });
        }

        session.questionIndex = nextIndex;
        session.currentQuestion = nextId;
        session.solved = false;
        session.attempts = SETTINGS[session.difficulty].attempts;
        session.hintsUsed = 0;
        session.cluesRevealed = 0;
        session.revealed = [];
        session.timeLeft = SETTINGS[session.difficulty].time;

        await session.save();

        return res.json({
            success: true,
            won: false,
            question: {
                id: question._id,
                clues: question.clues,
                difficulty: question.difficulty,
                answerLength: question.answer.length
            },
            attempts: session.attempts,
            timeLeft: session.timeLeft,
            score: session.score,
            questionIndex: session.questionIndex
        });
    } catch (error) {
        console.error("Next Question Error:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to load next question."
        });
    }
};

// Complete a game
const completeGame = async (req, res) => {
    try {
        let session = await GameSession.findById(req.params.sessionId);

        if (!session) {
            return res.status(404).json({
                success: false,
                message: "Session not found."
            });
        }

        if (session.status !== "completed") {
            const completedSession = await finalizeGame(
                session._id,
                "time"
            );

            if (completedSession) {
                session = completedSession;
            } else {
                session = await GameSession.findById(session._id);
            }
        }

        const question = await Question.findById(session.currentQuestion);

        if (!question) {
            return res.status(404).json({
                success: false,
                message: "Current question not found."
            });
        }

        return res.json({
            success: true,
            message: "Game completed!",
            score: session.score,
            answer: question.answer
        });

    } catch (error) {
        console.error("Complete Game Error:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to complete game."
        });
    }
};

module.exports = {
    startGame,
    getGameSession,
    submitAnswer,
    useGameHint,
    nextQuestion,
    completeGame
};
