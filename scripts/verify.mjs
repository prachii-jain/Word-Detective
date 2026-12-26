
// Run with: npm run verify
// Pure Node, no install needed

import assert from 'node:assert/strict';
import { QUESTIONS } from '../src/data/questions.js';

import {
  DIFFICULTY,
  MAX_HINTS,
  POINTS,
  createGame,
  gameReducer as r,
  isCorrect,
  normalizeAnswer,
  streakBonus,
} from '../src/logic/gameLogic.js';

let passed = 0;

const test = (name, fn) => {
  fn();
  passed += 1;
  console.log(`  ✓ ${name}`);
};

const answerOf = (s) => s.deck[s.index].answer;
const fresh = (d = 'easy') => createGame(d, () => 0.5);

console.log('Question database');

test('100 questions in total', () => {
  assert.equal(QUESTIONS.length, 100);
});

test('34 easy, 33 medium, 33 hard', () => {
  assert.equal(QUESTIONS.filter((q) => q.difficulty === 'easy').length, 34);
  assert.equal(QUESTIONS.filter((q) => q.difficulty === 'medium').length, 33);
  assert.equal(QUESTIONS.filter((q) => q.difficulty === 'hard').length, 33);
});

test('unique ids and unique answers', () => {
  assert.equal(new Set(QUESTIONS.map((q) => q.id)).size, 100);

  const answers = QUESTIONS.map((q) => q.answer.toUpperCase().trim());
  assert.equal(new Set(answers).size, 100);
});

test('exactly three non-empty, distinct clues each', () => {
  for (const q of QUESTIONS) {
    assert.equal(q.clues.length, 3, q.answer);
    assert.equal(new Set(q.clues).size, 3, q.answer);

    q.clues.forEach((c) => {
      assert.ok(c.trim().length > 10, q.answer);
    });
  }
});

test('no clue leaks its own answer', () => {
  for (const q of QUESTIONS) {
    q.clues.forEach((c) => {
      assert.ok(
        !c.toLowerCase().includes(q.answer.toLowerCase()),
        `${q.answer}: ${c}`
      );
    });
  }
});

console.log('\nAnswer handling');

test('case-insensitive and trims spaces', () => {
  assert.equal(normalizeAnswer('  sHaDoW  '), 'SHADOW');
  assert.ok(isCorrect('  shadow ', 'SHADOW'));
  assert.ok(!isCorrect('sha dow', 'SHADOW'));
  assert.ok(!isCorrect('   ', 'SHADOW'));
});

console.log('\nScoring, attempts and streaks');

test('difficulty timers are 60 / 45 / 30', () => {
  assert.deepEqual(
    [DIFFICULTY.easy.time, DIFFICULTY.medium.time, DIFFICULTY.hard.time],
    [60, 45, 30]
  );

  assert.deepEqual(
    [fresh('easy').timeLeft, fresh('medium').timeLeft, fresh('hard').timeLeft],
    [60, 45, 30]
  );
});

test('correct answer = +100 and status solved', () => {
  let s = fresh();

  s = r(s, {
    type: 'SUBMIT',
    value: ` ${answerOf(s).toLowerCase()} `,
  });

  assert.equal(s.score, 100);
  assert.equal(s.status, 'solved');
  assert.equal(s.feedback.type, 'correct');
  assert.equal(s.solved, 1);
});

test('wrong answer = -10 and one attempt lost', () => {
  let s = fresh();
  s = { ...s, score: 100 };

  s = r(s, { type: 'SUBMIT', value: 'zzz' });

  assert.equal(s.score, 90);
  assert.equal(s.attempts, DIFFICULTY.easy.attempts - 1);
  assert.equal(s.feedback.type, 'wrong');
  assert.equal(s.status, 'playing');
});

test('score never drops below zero', () => {
  let s = fresh();

  s = r(s, { type: 'SUBMIT', value: 'zzz' });

  assert.equal(s.score, 0);
});

test('empty input is rejected with no penalty', () => {
  const s0 = fresh();

  const s = r(s0, {
    type: 'SUBMIT',
    value: '   ',
  });

  assert.equal(s.score, s0.score);
  assert.equal(s.attempts, s0.attempts);
  assert.equal(s.feedback.type, 'error');
});

test('no second submission after the case is solved', () => {
  let s = fresh();

  s = r(s, { type: 'SUBMIT', value: answerOf(s) });

  const again = r(s, {
    type: 'SUBMIT',
    value: answerOf(s),
  });

  assert.equal(again, s);
  assert.equal(again.score, 100);
});

test('streak bonus: +0, +25, +50 ... capped at +100', () => {
  assert.deepEqual(
    [1, 2, 3, 4, 5, 6, 9].map(streakBonus),
    [0, 25, 50, 75, 100, 100, 100]
  );

  let s = fresh();
  const gains = [];

  for (let i = 0; i < 3; i += 1) {
    const before = s.score;

    s = r(s, {
      type: 'SUBMIT',
      value: answerOf(s),
    });

    gains.push(s.score - before);
    s = r(s, { type: 'NEXT' });
  }

  assert.deepEqual(gains, [100, 125, 150]);
  assert.equal(s.bestStreak, 3);
});

test('wrong answer resets the streak', () => {
  let s = fresh();

  s = r(s, { type: 'SUBMIT', value: answerOf(s) });
  s = r(s, { type: 'NEXT' });

  assert.equal(s.streak, 1);

  s = r(s, { type: 'SUBMIT', value: 'nope' });

  assert.equal(s.streak, 0);
});

test('attempts exhausted → game over', () => {
  let s = fresh('hard');

  for (let i = 0; i < DIFFICULTY.hard.attempts; i += 1) {
    s = r(s, { type: 'SUBMIT', value: 'nope' });
  }

  assert.equal(s.status, 'gameover');
  assert.equal(s.endReason, 'attempts');
  assert.equal(s.attempts, 0);

  assert.equal(
    r(s, { type: 'SUBMIT', value: answerOf(s) }),
    s
  );
});

console.log('\nTimer');

test('timer counts down and triggers game over at zero', () => {
  let s = fresh('hard');

  for (let i = 0; i < 29; i += 1) {
    s = r(s, { type: 'TICK' });
  }

  assert.equal(s.timeLeft, 1);
  assert.equal(s.status, 'playing');

  s = r(s, { type: 'TICK' });

  assert.equal(s.timeLeft, 0);
  assert.equal(s.status, 'gameover');
  assert.equal(s.endReason, 'time');

  assert.equal(r(s, { type: 'TICK' }), s);
});

test('timer stops once solved', () => {
  let s = fresh();

  s = r(s, { type: 'SUBMIT', value: answerOf(s) });

  assert.equal(r(s, { type: 'TICK' }).timeLeft, s.timeLeft);
});

console.log('\nClues and hints');

test('clues open one at a time, capped at three', () => {
  let s = fresh();

  assert.equal(s.cluesRevealed, 0);

  for (let i = 1; i <= 5; i += 1) {
    s = r(s, { type: 'REVEAL_CLUE' });
  }

  assert.equal(s.cluesRevealed, 3);
  assert.equal(s.status, 'playing');
  assert.equal(s.revealed.length, 0);
});

test('hint = -20, reveals a letter, limited to 2', () => {
  let s = fresh('medium');
  s = { ...s, score: 100 };

  s = r(s, { type: 'HINT', pick: 0 });

  assert.equal(s.score, 80);
  assert.equal(s.revealed.length, 1);

  s = r(s, { type: 'HINT', pick: 0.99 });

  assert.equal(s.score, 60);
  assert.equal(s.hintsUsed, MAX_HINTS);
  assert.equal(new Set(s.revealed).size, 2);

  const blocked = r(s, { type: 'HINT', pick: 0.3 });

  assert.equal(blocked.score, 60);
  assert.equal(blocked.revealed.length, 2);

  assert.ok(s.revealed.length < answerOf(s).length);
});

test('3-letter answer (EGG) can never be fully revealed', () => {
  let s = {
    ...fresh(),
    deck: [QUESTIONS.find((q) => q.answer === 'EGG')],
    score: 100,
  };

  s = r(s, { type: 'HINT', pick: 0 });
  s = r(s, { type: 'HINT', pick: 0 });

  assert.ok(s.revealed.length <= 2);
});

console.log('\nProgress and level unlocking');

test('Next moves to the following question and resets state', () => {
  let s = fresh();

  s = r(s, { type: 'REVEAL_CLUE' });
  s = r(s, { type: 'HINT', pick: 0 });
  s = r(s, { type: 'SUBMIT', value: answerOf(s) });
  s = r(s, { type: 'NEXT' });

  assert.equal(s.index, 1);
  assert.equal(s.status, 'playing');
  assert.equal(s.timeLeft, 60);
  assert.equal(s.attempts, DIFFICULTY.easy.attempts);
  assert.equal(s.cluesRevealed, 0);
  assert.equal(s.revealed.length, 0);
});

test('NEXT is ignored unless the case is solved', () => {
  const s = fresh();

  assert.equal(r(s, { type: 'NEXT' }), s);
});

test('solving all questions in a difficulty wins the game', () => {
  for (const d of ['easy', 'medium', 'hard']) {
    const total = QUESTIONS.filter((q) => q.difficulty === d).length;

    let s = fresh(d);

    for (let i = 0; i < total; i += 1) {
      s = r(s, {
        type: 'SUBMIT',
        value: answerOf(s),
      });

      s = r(s, { type: 'NEXT' });
    }

    assert.equal(s.status, 'won', d);
    assert.equal(s.solved, total, d);
  }
});

test('a game never repeats a question', () => {
  const s = createGame('medium');

  assert.equal(s.deck.length, 33);
  assert.equal(new Set(s.deck.map((q) => q.id)).size, 33);
});

console.log(`\n${passed} checks passed.`);

console.log(
  `Max possible score for a perfect run (easy): ${
    100 * 34 +
    Array.from({ length: 34 }, (_, i) => streakBonus(i + 1))
      .reduce((a, b) => a + b, 0)
  }`
);

void POINTS;
