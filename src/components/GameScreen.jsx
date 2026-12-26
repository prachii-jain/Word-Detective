
import { useEffect, useRef } from 'react';
import { Home } from 'lucide-react';
import { useGame } from '../hooks/useGame.js';
import { DIFFICULTY } from '../logic/gameLogic.js';
import { recordGame } from '../utils/storage.js';

import StatsBar from './StatsBar.jsx';
import ProgressBar from './ProgressBar.jsx';
import WordBlanks from './WordBlanks.jsx';
import ClueList from './ClueList.jsx';
import AnswerForm from './AnswerForm.jsx';
import Feedback from './Feedback.jsx';
import SolvedBanner from './SolvedBanner.jsx';
import ResultModal from './ResultModal.jsx';
import Magnifier from './Magnifier.jsx';

export default function GameScreen({
  difficulty,
  playerId,
  onHome,
  onChangeDifficulty,
  onLeaderboard
}) {
  const { state, actions } = useGame(difficulty, playerId);

  const cfg = DIFFICULTY[difficulty];
  const recorded = useRef(false);

  const finished =
    state.status === 'won' || state.status === 'gameover';

  const question = state.deck?.[state.index];

  const save = () => {
    if (recorded.current) return;

    recorded.current = true;

    recordGame({
      score: state.score,
      solved: state.solved,
      difficulty,
      won: state.status === 'won'
    });
  };

  useEffect(() => {
    if (finished) {
      save();
    } else {
      recorded.current = false;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  const quit = () => {
    if (state.solved > 0) {
      save();
    }

    actions.complete?.();
    onHome();
  };

  // Loading screen
  if (state.loading) {
    return (
      <main className="screen">
        <section className="glass">
          <Magnifier />
          <h2>Preparing your mystery...</h2>
          <p>Please wait while we load your case file.</p>
        </section>
      </main>
    );
  }

  // Error screen
  if (state.error) {
    return (
      <main className="screen">
        <section className="glass">
          <h2>Unable to load game</h2>
          <p role="alert">{state.error}</p>

          <button
            className="btn btn--primary"
            onClick={actions.restart}
          >
            Try Again
          </button>

          <button
            className="btn btn--ghost"
            onClick={onHome}
          >
            <Home size={16} /> Home
          </button>
        </section>
      </main>
    );
  }

  // Prevent rendering before the first question arrives
  if (!question) {
    return (
      <main className="screen">
        <section className="glass">
          <h2>Loading mystery...</h2>
        </section>
      </main>
    );
  }

  const tone =
    state.status === 'solved'
      ? 'good'
      : state.status === 'gameover'
        ? 'bad'
        : 'idle';

  return (
    <main className="screen game">
      <header className="game__head">
        <button
          className="btn btn--ghost btn--sm"
          onClick={quit}
        >
          <Home size={16} /> Quit
        </button>

        <span className={`badge badge--${difficulty}`}>
          {cfg.label} case file
        </span>
      </header>

      <StatsBar
        level={state.index + 1}
        total={state.deck.length}
        score={state.score}
        timeLeft={state.timeLeft}
        attempts={state.attempts}
        maxAttempts={cfg.attempts}
        streak={state.streak}
      />

      <ProgressBar
        solved={state.solved}
        total={state.deck.length}
        current={state.index}
      />

      <section className="glass case" key={question.id}>
        <div className="case__top">
          <Magnifier size="sm" />

          <div>
            <h2 className="case__title">
              Mystery {state.index + 1}
            </h2>

            <p className="case__sub">
              Use the clues to name the hidden word.
            </p>
          </div>
        </div>

        <WordBlanks
          key={question.id}
          answer={question.answer || ''}
          answerLength={question.answerLength}
          revealed={state.revealed}
          revealedLetters={state.revealedLetters}
          showAll={
            state.status === 'solved' ||
            state.status === 'gameover'
          }
          tone={tone}
        />

        <ClueList
          clues={question.clues}
          revealed={state.cluesRevealed}
        />

        <Feedback feedback={state.feedback} />

        {state.status === 'solved' ? (
          <SolvedBanner
            gained={state.feedback?.gained ?? 0}
            bonus={state.feedback?.bonus ?? 0}
            isLast={state.index + 1 >= state.deck.length}
            onNext={actions.next}
          />
        ) : (
          <AnswerForm
            resetKey={question.id}
            disabled={state.status !== 'playing'}
            cluesRevealed={state.cluesRevealed}
            hintsUsed={state.hintsUsed}
            onReveal={actions.revealClue}
            onHint={actions.getHint}
            onSubmit={actions.submit}
          />
        )}
      </section>

      {finished && (
        <ResultModal
          state={state}
          answer={question.answer}
          onRestart={actions.restart}
          onChangeDifficulty={onChangeDifficulty}
          onHome={onHome}
          onLeaderboard={onLeaderboard}
        />
      )}
    </main>
  );
}
