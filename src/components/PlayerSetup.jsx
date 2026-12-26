
import { useState } from 'react';
import { UserRound, ArrowLeft, Play, Sparkles } from 'lucide-react';
import { createPlayer } from '../services/api.js';
import './PlayerSetup.css';

export default function PlayerSetup({ onPlayerReady, onBack }) {
  const [nickname, setNickname] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanNickname = nickname.trim();

    if (cleanNickname.length < 2) {
      setError('Nickname must be at least 2 characters.');
      return;
    }

    if (cleanNickname.length > 20) {
      setError('Nickname cannot exceed 20 characters.');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const data = await createPlayer(cleanNickname);

      if (data.success) {
        onPlayerReady(data.player);
      } else {
        setError(data.message || 'Unable to create player.');
      }
    } catch (err) {
      setError(err.message || 'Unable to connect to server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="screen player-setup-screen">
      <header className="page-head">
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={onBack}
        >
          <ArrowLeft size={16} />
          Back
        </button>
      </header>

      <section className="player-setup">
        <form className="glass player-setup__card" onSubmit={handleSubmit}>
          <div className="player-setup__icon">
            <div className="player-setup__icon-glow" />
            <UserRound size={38} strokeWidth={1.7} />
          </div>

          <div className="player-setup__badge">
            <Sparkles size={13} />
            INVESTIGATION STARTS HERE
          </div>

          <h1 className="player-setup__title">
            Identify Yourself
          </h1>

          <p className="player-setup__description">
            Every great detective needs a name.
            Choose your nickname and enter the mystery.
          </p>

          <div className="player-setup__field">
            <label htmlFor="detective-nickname">
              YOUR DETECTIVE NAME
            </label>

            <input
              id="detective-nickname"
              type="text"
              value={nickname}
              onChange={(e) => {
                setNickname(e.target.value);
                setError('');
              }}
              placeholder="Enter your nickname"
              maxLength={20}
              autoComplete="nickname"
              autoFocus
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'nickname-error' : undefined}
            />

            <span className="player-setup__hint">
              2–20 characters
            </span>
          </div>

          {error && (
            <p
              id="nickname-error"
              className="player-setup__error"
              role="alert"
            >
              {error}
            </p>
          )}

          <button
            className="btn btn--primary btn--lg player-setup__submit"
            type="submit"
            disabled={loading}
          >
            <Play size={18} />
            {loading ? 'Connecting...' : 'Enter the Game'}
          </button>

          <div className="player-setup__footer">
            <span />
            YOUR INVESTIGATION AWAITS
            <span />
          </div>
        </form>
      </section>
    </main>
  );
}
