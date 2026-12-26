
import { useCallback, useEffect, useRef, useState } from 'react';

import {
  startGame as startGameApi,
  submitAnswer as submitAnswerApi,
  getHint as getHintApi,
  nextQuestion as nextQuestionApi,
  completeGame as completeGameApi
} from '../services/api.js';

import { TOTAL_CLUES } from '../logic/gameLogic.js';

const createInitialState = () => ({
  loading: true,
  error: '',
  deck: [],
  index: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  solved: 0,
  status: 'playing',
  endReason: null,
  timeLeft: 0,
  attempts: 0,
  cluesRevealed: 0,
  hintsUsed: 0,
  revealed: [],
  revealedLetters: [],
  feedback: null,
  moves: 0,
  submitting: false
});

export function useGame(difficulty, playerId) {
  const [state, setState] = useState(createInitialState);

  const sessionIdRef = useRef(null);
  const startedRef = useRef(false);
  const requestRef = useRef(false);
  const completedRef = useRef(false);

  // Start a new game
  const startNewGame = useCallback(async () => {
    if (!playerId) {
      setState({
        ...createInitialState(),
        loading: false,
        error: 'Player information is missing. Please go back and enter your nickname.'
      });
      return;
    }

    try {
      setState({
        ...createInitialState(),
        loading: true
      });

      requestRef.current = false;
      completedRef.current = false;
      sessionIdRef.current = null;

      const data = await startGameApi(playerId, difficulty);

      if (!data.success) {
        throw new Error(data.message || 'Unable to start game.');
      }

      sessionIdRef.current = data.sessionId;

      const deck = Array(data.totalQuestions).fill(null);

      deck[0] = {
        ...data.question,
        answer: null
      };

      setState({
        ...createInitialState(),
        loading: false,
        deck,
        index: 0,
        timeLeft: data.timeLeft,
        attempts: data.attempts,
        status: 'playing'
      });
    } catch (error) {
      setState({
        ...createInitialState(),
        loading: false,
        error: error.message || 'Unable to connect to the server.'
      });
    }
  }, [playerId, difficulty]);

  // Start game only once
  useEffect(() => {
    if (startedRef.current) return;

    startedRef.current = true;
    startNewGame();
  }, [startNewGame]);

  // Countdown timer
  useEffect(() => {
    if (state.loading || state.status !== 'playing') return;

    const timer = setInterval(() => {
      setState(prev => {
        if (prev.status !== 'playing') return prev;

        if (prev.timeLeft <= 1) {
          return {
            ...prev,
            timeLeft: 0,
            status: 'gameover',
            endReason: 'time',
            feedback: {
              id: Date.now(),
              type: 'error',
              message: 'Time is up! Game over.'
            }
          };
        }

        return {
          ...prev,
          timeLeft: prev.timeLeft - 1
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [state.loading, state.status, state.index]);

  // Complete session and reveal answer when timer ends
  useEffect(() => {
    if (
      state.status !== 'gameover' ||
      state.endReason !== 'time' ||
      !sessionIdRef.current ||
      completedRef.current
    ) {
      return;
    }

    completedRef.current = true;

    const finishTimedGame = async () => {
      try {
        const data = await completeGameApi(sessionIdRef.current);

        if (!data.success) {
          throw new Error(data.message || 'Unable to complete game.');
        }

        setState(prev => {
          const deck = [...prev.deck];

          if (deck[prev.index]) {
            deck[prev.index] = {
              ...deck[prev.index],
              answer: data.answer || deck[prev.index].answer
            };
          }

          return {
            ...prev,
            deck,
            score: data.score ?? prev.score
          };
        });
      } catch (error) {
        console.error('Game completion error:', error);
      }
    };

    finishTimedGame();
  }, [state.status, state.endReason]);

  // Reveal clue
  const revealClue = useCallback(() => {
    setState(prev => {
      if (
        prev.status !== 'playing' ||
        prev.cluesRevealed >= TOTAL_CLUES
      ) {
        return prev;
      }

      return {
        ...prev,
        cluesRevealed: prev.cluesRevealed + 1,
        moves: prev.moves + 1
      };
    });
  }, []);

  // Get hint without changing the actual answer
  const getHint = useCallback(async () => {
    if (
      !sessionIdRef.current ||
      requestRef.current ||
      state.status !== 'playing'
    ) {
      return;
    }

    requestRef.current = true;

    try {
      const data = await getHintApi(sessionIdRef.current);

      setState(prev => {
        if (prev.status !== 'playing') return prev;

        return {
          ...prev,
          revealed: [
            ...new Set([...prev.revealed, data.revealed])
          ],
          revealedLetters: [
            ...prev.revealedLetters.filter(
              item => item.index !== data.revealed
            ),
            {
              index: data.revealed,
              letter: data.letter
            }
          ],
          hintsUsed: data.hintsUsed,
          score: data.score,
          moves: prev.moves + 1,
          feedback: {
            id: Date.now(),
            type: 'hint',
            message: `Hint revealed: ${data.letter}`
          }
        };
      });
    } catch (error) {
      setState(prev => ({
        ...prev,
        feedback: {
          id: Date.now(),
          type: 'error',
          message: error.message || 'Unable to get hint.'
        }
      }));
    } finally {
      requestRef.current = false;
    }
  }, [state.status]);

  // Submit answer
  const submit = useCallback(async (value) => {
    if (
      !sessionIdRef.current ||
      requestRef.current ||
      state.status !== 'playing'
    ) {
      return;
    }

    requestRef.current = true;

    setState(prev => ({
      ...prev,
      submitting: true
    }));

    try {
      const data = await submitAnswerApi(
        sessionIdRef.current,
        value
      );

      if (data.correct) {
        setState(prev => {
          const deck = [...prev.deck];

          deck[prev.index] = {
            ...deck[prev.index],
            answer: data.answer
          };

          return {
            ...prev,
            deck,
            score: data.score,
            streak: data.streak,
            bestStreak: data.bestStreak,
            solved: data.solvedCount,
            status: 'solved',
            submitting: false,
            moves: prev.moves + 1,
            feedback: {
              id: Date.now(),
              type: 'correct',
              gained: data.gained,
              bonus: data.bonus,
              message: data.message
            }
          };
        });
      } else {
        setState(prev => {
          const deck = [...prev.deck];

          if (data.answer && deck[prev.index]) {
            deck[prev.index] = {
              ...deck[prev.index],
              answer: data.answer
            };
          }

          return {
            ...prev,
            deck,
            attempts: data.attempts,
            score: data.score,
            streak: 0,
            status: data.status === 'completed'
              ? 'gameover'
              : prev.status,
            endReason: data.status === 'completed'
              ? 'attempts'
              : null,
            submitting: false,
            moves: prev.moves + 1,
            feedback: {
              id: Date.now(),
              type: 'wrong',
              message: data.message
            }
          };
        });

        if (data.status === 'completed') {
          completedRef.current = true;
        }
      }
    } catch (error) {
      setState(prev => ({
        ...prev,
        submitting: false,
        feedback: {
          id: Date.now(),
          type: 'error',
          message: error.message || 'Unable to submit answer.'
        }
      }));
    } finally {
      requestRef.current = false;
    }
  }, [state.status]);

  // Load next question
  const next = useCallback(async () => {
    if (!sessionIdRef.current || requestRef.current) return;

    requestRef.current = true;

    try {
      const data = await nextQuestionApi(sessionIdRef.current);

      if (data.won) {
        completedRef.current = true;

        setState(prev => ({
          ...prev,
          score: data.score,
          status: 'won',
          feedback: null
        }));

        return;
      }

      setState(prev => {
        const deck = [...prev.deck];

        deck[data.questionIndex] = {
          ...data.question,
          answer: null
        };

        return {
          ...prev,
          deck,
          index: data.questionIndex,
          score: data.score,
          attempts: data.attempts,
          timeLeft: data.timeLeft,
          cluesRevealed: 0,
          hintsUsed: 0,
          revealed: [],
          revealedLetters: [],
          status: 'playing',
          endReason: null,
          feedback: null,
          submitting: false,
          moves: 0
        };
      });
    } catch (error) {
      setState(prev => ({
        ...prev,
        feedback: {
          id: Date.now(),
          type: 'error',
          message: error.message || 'Unable to load next question.'
        }
      }));
    } finally {
      requestRef.current = false;
    }
  }, []);

  // Complete game manually
  const complete = useCallback(async () => {
    if (!sessionIdRef.current || completedRef.current) return;

    completedRef.current = true;

    try {
      await completeGameApi(sessionIdRef.current);
    } catch (error) {
      console.error('Game completion error:', error);
    }
  }, []);

  // Restart game
  const restart = useCallback(() => {
    startNewGame();
  }, [startNewGame]);

  return {
    state,
    actions: {
      revealClue,
      getHint,
      submit,
      next,
      restart,
      complete
    }
  };
}
