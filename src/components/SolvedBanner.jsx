import { ChevronRight, Sparkles, Trophy } from 'lucide-react';

const SPARKS = Array.from({ length: 14 }, (_, i) => i);

export default function SolvedBanner({ gained, bonus, isLast, onNext }) {
  return (
    <div className="solved" role="status">
      <div className="solved__burst" aria-hidden="true">
        {SPARKS.map((i) => (
          <span key={i} style={{ '--a': `${(360 / SPARKS.length) * i}deg`, '--d': `${i % 2 ? 70 : 100}px` }} />
        ))}
      </div>
      <Sparkles className="solved__icon" size={34} />
      <h3>Mystery solved!</h3>
      <p>+{gained} points{bonus ? ` · streak bonus +${bonus}` : ''}</p>
      <button className="btn btn--primary btn--lg" onClick={onNext} autoFocus>
        {isLast ? <><Trophy size={20} /> Close the case file</> : <>Next Mystery <ChevronRight size={20} /></>}
      </button>
    </div>
  );
}
