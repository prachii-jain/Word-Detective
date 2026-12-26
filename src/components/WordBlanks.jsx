
/** Hidden word tiles. Hint letters appear separately from the full answer. */
export default function WordBlanks({
  answer,
  answerLength,
  revealed = [],
  revealedLetters = [],
  showAll,
  tone
}) {
  const wordLength = answerLength ?? answer?.length ?? 0;

  const letters = answer
    ? [...answer]
    : Array(wordLength).fill('');

  const hintMap = new Map(
    revealedLetters.map(item => [item.index, item.letter])
  );

  return (
    <div
      className={`blanks blanks--${tone}`}
      role="img"
      aria-label={`Mystery word with ${wordLength} letters`}
    >
      {letters.map((letter, i) => {
        const hintLetter = hintMap.get(i);

        const displayLetter = showAll
          ? letter
          : hintLetter || '';

        const shown = Boolean(displayLetter);

        return (
          <span
            key={i}
            className={shown ? 'tile tile--shown' : 'tile'}
            style={{ animationDelay: `${i * 40}ms` }}
          >
            {shown ? displayLetter : ''}
          </span>
        );
      })}

      <span className="blanks__count">
        {wordLength} letters
      </span>
    </div>
  );
}
