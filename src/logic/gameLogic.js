// Pure game logic: no React, no DOM. Fully testable with `npm run verify`.
import { QUESTIONS } from '../data/questions.js';

export const POINTS = {
  CORRECT: 100,
  WRONG: 10,
  HINT: 20,
  STREAK_STEP: 25, // extra points per consecutive correct answer beyond the first
  STREAK_CAP: 100,
};

export const MAX_HINTS = 2;
export const TOTAL_CLUES = 3;

export const DIFFICULTY = {
  easy: { key: 'easy', label: 'Easy', time: 60, attempts: 5, tagline: 'Everyday words and direct clues.' },
  medium: { key: 'medium', label: 'Medium', time: 45, attempts: 4, tagline: 'Trickier words and indirect clues.' },
  hard: { key: 'hard', label: 'Hard', time: 30, attempts: 3, tagline: 'Complex words and tricky clues.' },
};
export const DIFFICULTY_KEYS = Object.keys(DIFFICULTY);

export const questionCount = (difficulty) => QUESTIONS.filter((q) => q.difficulty === difficulty).length;

/** Trim, collapse inner whitespace, ignore case. */
export const normalizeAnswer = (value) => String(value ?? '').trim().replace(/\s+/g, ' ').toUpperCase();

export const isCorrect = (guess, answer) => {
  const g = normalizeAnswer(guess);
  return g !== '' && g === normalizeAnswer(answer);
};

/** 2nd correct in a row = +25, 3rd = +50 … capped at +100. */
export const streakBonus = (streak) => (streak < 2 ? 0 : Math.min((streak - 1) * POINTS.STREAK_STEP, POINTS.STREAK_CAP));

export function shuffle(list, rng = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function createGame(difficulty, rng = Math.random) {
  const cfg = DIFFICULTY[difficulty];
  return {
    difficulty,
    deck: shuffle(QUESTIONS.filter((q) => q.difficulty === difficulty), rng),
    index: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    solved: 0,
    status: 'playing', // playing | solved | gameover | won
    endReason: null, // 'time' | 'attempts'
    timeLeft: cfg.time,
    attempts: cfg.attempts,
    cluesRevealed: 0,
    hintsUsed: 0,
    revealed: [], // letter positions uncovered by hints
    feedback: null, // { id, type, message, ... }
    moves: 0,
  };
}

const withFeedback = (state, patch, type, message, extra = {}) => ({
  ...state,
  ...patch,
  moves: state.moves + 1,
  feedback: { id: state.moves + 1, type, message, ...extra },
});

export function gameReducer(state, action) {
  switch (action.type) {
    case 'REVEAL_CLUE': {
      if (state.status !== 'playing' || state.cluesRevealed >= TOTAL_CLUES) return state;
      return { ...state, cluesRevealed: state.cluesRevealed + 1 };
    }

    case 'HINT': {
      if (state.status !== 'playing') return state;
      const { answer } = state.deck[state.index];
      if (state.hintsUsed >= MAX_HINTS) {
        return withFeedback(state, {}, 'info', 'No hints left for this mystery.');
      }
      const hidden = [...answer].map((_, i) => i).filter((i) => !state.revealed.includes(i));
      if (hidden.length <= 1) {
        return withFeedback(state, {}, 'info', 'Only one letter is left. Time to name it!');
      }
      const pick = hidden[Math.min(hidden.length - 1, Math.floor((action.pick ?? 0) * hidden.length))];
      const score = Math.max(0, state.score - POINTS.HINT);
      return withFeedback(
        state,
        { score, hintsUsed: state.hintsUsed + 1, revealed: [...state.revealed, pick] },
        'hint',
        `Letter ${pick + 1} uncovered (-${state.score - score}).`,
      );
    }

    case 'SUBMIT': {
      if (state.status !== 'playing') return state; // blocks double submissions
      const { answer } = state.deck[state.index];
      if (normalizeAnswer(action.value) === '') {
        return withFeedback(state, {}, 'error', 'Type your answer before submitting.');
      }
      if (isCorrect(action.value, answer)) {
        const streak = state.streak + 1;
        const bonus = streakBonus(streak);
        const gained = POINTS.CORRECT + bonus;
        return withFeedback(
          state,
          {
            score: state.score + gained,
            streak,
            bestStreak: Math.max(state.bestStreak, streak),
            solved: state.solved + 1,
            status: 'solved',
          },
          'correct',
          'Case solved!',
          { gained, bonus },
        );
      }
      const attempts = state.attempts - 1;
      const score = Math.max(0, state.score - POINTS.WRONG);
      const lost = state.score - score;
      if (attempts <= 0) {
        return withFeedback(state, { attempts: 0, score, streak: 0, status: 'gameover', endReason: 'attempts' }, 'wrong', 'Out of attempts.');
      }
      return withFeedback(
        state,
        { attempts, score, streak: 0 },
        'wrong',
        `Not that one (-${lost}). ${attempts} attempt${attempts === 1 ? '' : 's'} left.`,
      );
    }

    case 'TICK': {
      if (state.status !== 'playing') return state;
      const timeLeft = state.timeLeft - 1;
      if (timeLeft <= 0) {
        return withFeedback(state, { timeLeft: 0, streak: 0, status: 'gameover', endReason: 'time' }, 'wrong', "Time's up.");
      }
      return { ...state, timeLeft };
    }

    case 'NEXT': {
      if (state.status !== 'solved') return state;
      const next = state.index + 1;
      if (next >= state.deck.length) return { ...state, status: 'won', feedback: null };
      return {
        ...state,
        index: next,
        status: 'playing',
        timeLeft: DIFFICULTY[state.difficulty].time,
        attempts: DIFFICULTY[state.difficulty].attempts,
        cluesRevealed: 0,
        hintsUsed: 0,
        revealed: [],
        feedback: null,
      };
    }

    case 'RESTART':
      return action.game;

    default:
      return state;
  }
}
