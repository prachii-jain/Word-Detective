import { Clock, Flame, Heart, Star } from 'lucide-react';

export default function StatsBar({ level, total, score, timeLeft, attempts, maxAttempts, streak }) {
  const low = timeLeft <= 10;
  return (
    <section className="stats" aria-label="Game status">
      <div className="stat">
        <span className="stat__label">Level</span>
        <strong>{level}<small>/{total}</small></strong>
      </div>
      <div className="stat">
        <span className="stat__label"><Star size={14} /> Score</span>
        <strong>{score}</strong>
      </div>
      <div className={low ? 'stat stat--timer stat--low' : 'stat stat--timer'} role="timer" aria-live="off">
        <span className="stat__label"><Clock size={14} /> Time</span>
        <strong>{String(timeLeft).padStart(2, '0')}s</strong>
      </div>
      <div className="stat">
        <span className="stat__label">Attempts</span>
        <strong className="hearts" aria-label={`${attempts} of ${maxAttempts} attempts left`}>
          {Array.from({ length: maxAttempts }, (_, i) => (
            <Heart key={i} size={16} className={i < attempts ? 'heart heart--on' : 'heart'} />
          ))}
        </strong>
      </div>
      {streak >= 2 && (
        <div className="stat stat--streak">
          <span className="stat__label"><Flame size={14} /> Streak</span>
          <strong>x{streak}</strong>
        </div>
      )}
    </section>
  );
}
