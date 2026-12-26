// Local-only persistence (browser localStorage). No backend involved.
const KEY = 'word-detective:v1';
const EMPTY = { bestScore: 0, totalSolved: 0, gamesPlayed: 0, leaderboard: [] };

export function loadStats() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...EMPTY, ...JSON.parse(raw) } : { ...EMPTY };
  } catch {
    return { ...EMPTY };
  }
}

function save(stats) {
  try {
    localStorage.setItem(KEY, JSON.stringify(stats));
  } catch {
    /* storage unavailable: the game still works, scores just won't persist */
  }
}

export function recordGame({ score, solved, difficulty, won }) {
  const s = loadStats();
  const leaderboard = score > 0
    ? [...s.leaderboard, { score, solved, difficulty, won, date: Date.now() }]
        .sort((a, b) => b.score - a.score || b.solved - a.solved)
        .slice(0, 10)
    : s.leaderboard;
  const next = {
    bestScore: Math.max(s.bestScore, score),
    totalSolved: s.totalSolved + solved,
    gamesPlayed: s.gamesPlayed + 1,
    leaderboard,
  };
  save(next);
  return next;
}

export function clearStats() {
  save({ ...EMPTY });
  return { ...EMPTY };
}
