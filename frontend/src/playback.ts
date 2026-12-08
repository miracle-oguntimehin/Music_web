// Shared "now playing" state for the bottom player.
// Uses its own storage key: "id" is the Spotify client ID saved by Login.
const NOW_PLAYING_KEY = 'now_playing';
export const NOW_PLAYING_EVENT = 'musicweb:now-playing';

export const currentTrack = () => localStorage.getItem(NOW_PLAYING_KEY);

// Updating in place (no page reload) keeps the click's user activation, so audio can start.
export const playTrack = (id: string) => {
  localStorage.setItem(NOW_PLAYING_KEY, id);
  window.dispatchEvent(new Event(NOW_PLAYING_EVENT));
};

export const stopTrack = () => {
  localStorage.removeItem(NOW_PLAYING_KEY);
  window.dispatchEvent(new Event(NOW_PLAYING_EVENT));
};

export const formatDuration = (ms: number) => {
  const total = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
};
