import { CheckCircle2, Info, Lightbulb, XCircle } from 'lucide-react';

const ICONS = { correct: CheckCircle2, wrong: XCircle, error: Info, info: Info, hint: Lightbulb };

/** Instant feedback. Re-keyed on every move so the animation replays. */
export default function Feedback({ feedback }) {
  if (!feedback) return <div className="feedback feedback--empty" aria-hidden="true" />;
  const Icon = ICONS[feedback.type] ?? Info;
  const text = feedback.type === 'correct'
    ? `Case solved! +${feedback.gained} points${feedback.bonus ? ` (includes +${feedback.bonus} streak bonus)` : ''}`
    : feedback.message;
  return (
    <div key={feedback.id} className={`feedback feedback--${feedback.type}`} role="status" aria-live="polite">
      <Icon size={20} /> <span>{text}</span>
    </div>
  );
}
