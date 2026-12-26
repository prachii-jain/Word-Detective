
import { useState } from 'react';
import { User, ArrowLeft, Play } from 'lucide-react';
import { createPlayer } from '../services/api.js';

export default function PlayerSetup({ onPlayerReady, onBack }) {
  const [nickname, setNickname] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (nickname.trim().length < 2) {
      setError('Nickname must be at least 2 characters.');
      return;
    }

    if (nickname.trim().length > 20) {
      setError('Nickname cannot exceed 20 characters.');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const data = await createPlayer(nickname.trim());

      if (data.success) {
        onPlayerReady(data.player);
      }
    } catch (err) {
      setError(err.message || 'Unable to connect to server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="screen">
      <header className="page-head">
        <button className="btn btn--ghost btn--sm" onClick={onBack}>
          <ArrowLeft size={16} /> Back
        </button>
      </header>

      <form className="glass" onSubmit={handleSubmit}>
        <User size={36} />
        <h2>Detective, what's your name?</h2>
        <p>Enter a nickname to begin your investigation.</p>

        <input
          type="text"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          placeholder="Enter your nickname"
          maxLength={20}
          autoFocus
        />

        {error && <p role="alert">{error}</p>}

        <button
          className="btn btn--primary btn--lg"
          type="submit"
          disabled={loading}
        >
          <Play size={18} />
          {loading ? 'Connecting...' : 'Continue'}
        </button>
      </form>
    </main>
  );
}
