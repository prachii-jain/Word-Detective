import { useState } from 'react';
import { ArrowLeft, Medal, Play, Trash2 } from 'lucide-react';
import { clearStats, loadStats } from '../utils/storage.js';
import { DIFFICULTY } from '../logic/gameLogic.js';

export default function Leaderboard({ onBack, onStart }) {
  const [stats, setStats] = useState(loadStats);
  const rows = stats.leaderboard;

  return (
    <main className="screen">
      <header className="page-head">
        <button className="btn btn--ghost btn--sm" onClick={onBack}><ArrowLeft size={16} /> Back</button>
        <h2>Leaderboard</h2>
      </header>

      <section className="glass board">
        {rows.length === 0 ? (
          <div className="board__empty">
            <Medal size={40} />
            <p>No cases on file yet. Finish a game and your score will appear here.</p>
            <button className="btn btn--primary" onClick={onStart}><Play size={18} /> Start Game</button>
          </div>
        ) : (
          <ol className="board__list">
            {rows.map((row, i) => (
              <li key={row.date} className={i === 0 ? 'board__row board__row--top' : 'board__row'}>
                <span className="board__rank">{i + 1}</span>
                <span className="board__main">
                  <strong>{row.score} pts</strong>
                  <small>
                    {DIFFICULTY[row.difficulty]?.label ?? row.difficulty} · {row.solved} solved
                    {row.won ? ' · file closed' : ''}
                  </small>
                </span>
                <time className="board__date">{new Date(row.date).toLocaleDateString()}</time>
              </li>
            ))}
          </ol>
        )}
      </section>

      {rows.length > 0 && (
        <div className="page-foot">
          <button className="btn btn--ghost" onClick={() => setStats(clearStats())}>
            <Trash2 size={16} /> Clear scores
          </button>
        </div>
      )}
    </main>
  );
}
