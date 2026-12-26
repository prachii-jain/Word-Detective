import { Check, Lock } from 'lucide-react';

/** Progress bar plus a row of level pips that unlock as cases are solved. */
export default function ProgressBar({ solved, total, current }) {
  const pct = Math.round((solved / total) * 100);
  return (
    <div className="progress">
      <div className="progress__track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Case progress">
        <div className="progress__fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="progress__pips">
        {Array.from({ length: total }, (_, i) => {
          const state = i < solved ? 'done' : i === current ? 'current' : 'locked';
          return (
            <span key={i} className={`pip pip--${state}`} title={`Level ${i + 1}`}>
              {state === 'done' ? <Check size={12} /> : state === 'locked' ? <Lock size={11} /> : i + 1}
            </span>
          );
        })}
      </div>
    </div>
  );
}
