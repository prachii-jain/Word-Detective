
const API_BASE_URL = 'https://word-detective-backend-72de.onrender.com/api';

// Common API request handler
async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
}

// Player APIs
export const createPlayer = (nickname) =>
  apiRequest('/players', {
    method: 'POST',
    body: JSON.stringify({ nickname }),
  });

// Game APIs
export const startGame = (playerId, difficulty) =>
  apiRequest('/games/start', {
    method: 'POST',
    body: JSON.stringify({ playerId, difficulty }),
  });

export const getGameSession = (sessionId) =>
  apiRequest(`/games/${sessionId}`);

export const submitAnswer = (sessionId, answer) =>
  apiRequest(`/games/${sessionId}/answer`, {
    method: 'POST',
    body: JSON.stringify({ answer }),
  });

export const getHint = (sessionId) =>
  apiRequest(`/games/${sessionId}/hint`, {
    method: 'POST',
  });

export const nextQuestion = (sessionId) =>
  apiRequest(`/games/${sessionId}/next`, {
    method: 'POST',
  });

export const completeGame = (sessionId) =>
  apiRequest(`/games/${sessionId}/complete`, {
    method: 'POST',
  });

// Player statistics
export const getPlayerStats = (playerId) =>
  apiRequest(`/players/${playerId}`);
