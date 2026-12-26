import { ArrowLeft, Clock, Flame, Lightbulb, Play, Search, Target, Unlock, XCircle, CheckCircle2 } from 'lucide-react';

const RULES = [
  { Icon: Search, tone: 'cyan', title: 'Find the hidden word', text: 'Every case hides one mystery word. Use the clues to work out what it is.' },
  { Icon: Lightbulb, tone: 'purple', title: 'Reveal clues one by one', text: 'Each case has three clues. Open them in order, only when you need them. Clues are free.' },
  { Icon: CheckCircle2, tone: 'good', title: 'Correct answer: +100', text: 'Solve the case to score points and unlock the next level.' },
  { Icon: XCircle, tone: 'bad', title: 'Wrong answer: -10', text: 'Every miss costs points and one attempt. Run out of attempts and the case goes cold.' },
  { Icon: Lightbulb, tone: 'warn', title: 'Hint: -20', text: 'A hint uncovers one letter of the word. You get up to two hints per case.' },
  { Icon: Clock, tone: 'cyan', title: 'Beat the clock', text: 'Each case has a time limit: 60 seconds on Easy, 45 on Medium and 30 on Hard.' },
  { Icon: Unlock, tone: 'purple', title: 'Unlock the next level', text: 'Solve a case to open the next one. Clear all 10 to close the file.' },
  { Icon: Flame, tone: 'warn', title: 'Build a streak', text: 'Consecutive correct answers add a bonus: +25, +50, +75 and up to +100 per case.' },
];

export default function HowToPlay({ onBack, onStart }) {
  return (
    <main className="screen">
      <header className="page-head">
        <button className="btn btn--ghost btn--sm" onClick={onBack}><ArrowLeft size={16} /> Back</button>
        <h2>How to Play</h2>
      </header>

      <div className="rules">
        {RULES.map(({ Icon, tone, title, text }) => (
          <article key={title} className="glass rule">
            <span className={`rule__icon tone-${tone}`}><Icon size={22} /></span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="page-foot">
        <button className="btn btn--primary btn--lg" onClick={onStart}><Target size={20} /> Pick a difficulty</button>
        <button className="btn btn--ghost btn--lg" onClick={onBack}><Play size={20} /> Back to home</button>
      </div>
    </main>
  );
}
