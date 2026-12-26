import { Eye, Lock } from 'lucide-react';

export default function ClueList({ clues, revealed }) {
  return (
    <ol className="clues">
      {clues.map((clue, i) => {
        const open = i < revealed;
        return (
          <li key={i} className={open ? 'clue clue--open' : 'clue'}>
            <span className="clue__badge">{open ? <Eye size={16} /> : <Lock size={16} />}</span>
            <div>
              <span className="clue__title">Clue {i + 1}</span>
              <p>{open ? clue : 'Locked. Reveal it when you need it.'}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
