import { Clock, Home, RotateCcw, Skull, SlidersHorizontal, Trophy } from 'lucide-react';

export default function ResultModal({ state, answer, onRestart, onChangeDifficulty, onHome, onLeaderboard }) {
  const won = state.status === 'won';
  const reason = state.endReason === 'time' ? "Time ran out before you named the word." : 'You used every attempt.';
  const Icon = won ? Trophy : state.endReason === 'time' ? Clock : Skull;

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="result-title">
      <div className={won ? 'glass modal__card modal__card--won' : 'glass modal__card modal__card--lost'}>
        <span className="modal__icon"><Icon size={34} /></span>
        <h2 id="result-title">{won ? 'Case file closed!' : 'Game Over'}</h2>
        <p className="modal__lead">
          {won ? 'You solved every mystery in this difficulty. Sharp work, detective.' : reason}
        </p>

        {!won && (
          <p className="modal__answer">The word was <strong>{answer}</strong></p>
        )}

        <dl className="modal__stats">
          <div><dt>Score</dt><dd>{state.score}</dd></div>
          <div><dt>Cases solved</dt><dd>{state.solved}</dd></div>
          <div><dt>Best streak</dt><dd>{state.bestStreak}</dd></div>
        </dl>

        <div className="modal__actions">
          <button className="btn btn--primary" onClick={onRestart} autoFocus><RotateCcw size={18} /> Play Again</button>
          <button className="btn btn--ghost" onClick={onChangeDifficulty}><SlidersHorizontal size={18} /> Change Difficulty</button>
          <button className="btn btn--ghost" onClick={onLeaderboard}><Trophy size={18} /> Leaderboard</button>
          <button className="btn btn--ghost" onClick={onHome}><Home size={18} /> Home</button>
        </div>
      </div>
    </div>
  );
}
