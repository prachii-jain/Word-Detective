import { useEffect, useRef, useState } from 'react';
import { Lightbulb, Send, Unlock } from 'lucide-react';
import { MAX_HINTS, POINTS, TOTAL_CLUES } from '../logic/gameLogic.js';

export default function AnswerForm({ disabled, cluesRevealed, hintsUsed, onReveal, onHint, onSubmit, resetKey }) {
  const [value, setValue] = useState('');
  const inputRef = useRef(null);

  // New question: clear the field and focus it.
  useEffect(() => {
    setValue('');
    inputRef.current?.focus();
  }, [resetKey]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (disabled || value.trim() === '') return;
    onSubmit(value);
    setValue('');
    inputRef.current?.focus();
  };

  const allClues = cluesRevealed >= TOTAL_CLUES;
  const noHints = hintsUsed >= MAX_HINTS;

  return (
    <form className="answer" onSubmit={handleSubmit} noValidate>
      <div className="answer__tools">
        <button type="button" className="btn btn--ghost" onClick={onReveal} disabled={disabled || allClues}>
          <Unlock size={18} /> {allClues ? 'All clues open' : `Reveal Clue ${cluesRevealed + 1}`}
        </button>
        <button type="button" className="btn btn--ghost btn--hint" onClick={onHint} disabled={disabled || noHints}>
          <Lightbulb size={18} /> Get Hint <small>-{POINTS.HINT}</small>
        </button>
      </div>
      <div className="answer__row">
        <input
          ref={inputRef}
          className="answer__input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Type your answer…"
          aria-label="Your answer"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck="false"
          disabled={disabled}
        />
        <button type="submit" className="btn btn--primary" disabled={disabled || value.trim() === ''}>
          <Send size={18} /> Submit Answer
        </button>
      </div>
    </form>
  );
}
