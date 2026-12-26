import { ArrowLeft, Clock, Flame, Heart, Leaf, Skull } from 'lucide-react';
import { DIFFICULTY, DIFFICULTY_KEYS, questionCount } from '../logic/gameLogic.js';

const ICONS = { easy: Leaf, medium: Flame, hard: Skull };

export default function DifficultySelect({ onSelect, onBack }) {
  return (
    <main className="screen">
      <header className="page-head">
        <button className="btn btn--ghost btn--sm" onClick={onBack}><ArrowLeft size={16} /> Back</button>
        <h2>Choose your case file</h2>
      </header>

      <div className="levels">
        {DIFFICULTY_KEYS.map((key) => {
          const cfg = DIFFICULTY[key];
          const Icon = ICONS[key];
          return (
            <button key={key} className={`glass level-card level-card--${key}`} onClick={() => onSelect(key)}>
              <span className="level-card__icon"><Icon size={30} /></span>
              <h3>{cfg.label}</h3>
              <p>{cfg.tagline}</p>
              <ul>
                <li><Clock size={16} /> {cfg.time} seconds per case</li>
                <li><Heart size={16} /> {cfg.attempts} attempts per case</li>
                <li><Flame size={16} /> {questionCount(key)} mysteries</li>
              </ul>
              <span className="level-card__cta">Open case file</span>
            </button>
          );
        })}
      </div>
    </main>
  );
}
