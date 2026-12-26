import { useState } from 'react';
import { BookOpen, Fingerprint, Play, Trophy } from 'lucide-react';
import Magnifier from './Magnifier.jsx';
import { loadStats } from '../utils/storage.js';

export default function HomePage({ onStart, onHowTo, onLeaderboard }) {
  const [stats] = useState(loadStats);

  return (
    <main className="screen home">
      <Magnifier />
      <h1 className="home__title">WORD DETECTIVE</h1>
      <p className="home__subtitle">Solve the Mystery</p>
      <p className="home__tagline">Every Word Has a Mystery. Can You Solve It?</p>

      <div className="home__actions">
        <button className="btn btn--primary btn--lg" onClick={onStart}>
          <Play size={20} /> Start Game
        </button>
        <button className="btn btn--ghost btn--lg" onClick={onHowTo}>
          <BookOpen size={20} /> How to Play
        </button>
        <button className="btn btn--ghost btn--lg" onClick={onLeaderboard}>
          <Trophy size={20} /> Leaderboard
        </button>
      </div>

      <div className="home__stats">
        <div className="glass stat-card">
          <Trophy className="stat-card__icon stat-card__icon--gold" size={26} />
          <div>
            <strong>{stats.bestScore}</strong>
            <span>Best Score</span>
          </div>
        </div>
        <div className="glass stat-card">
          <Fingerprint className="stat-card__icon" size={26} />
          <div>
            <strong>{stats.totalSolved}</strong>
            <span>Total Cases Solved</span>
          </div>
        </div>
      </div>
    </main>
  );
}
