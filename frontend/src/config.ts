// Spotify only accepts the exact redirect URI registered on the app, so build it
// from wherever the app is actually served (e.g. https://<user>.github.io/Music_web/).
// Note: Spotify no longer accepts "localhost"; for local dev use http://127.0.0.1:3000.
export const SPOTIFY_REDIRECT_URI = `${window.location.origin}${process.env.PUBLIC_URL}/`;

// Demo mode (default): every Spotify Web API call is answered from a bundled, fictional
// sample catalogue (see src/demo). Spotify has removed or restricted most endpoints this app uses
// (/browse/*, /recommendations) for development-mode apps, so the live site runs on
// sample data. Build with REACT_APP_DEMO_MODE=false to talk to the real API again.
export const DEMO_MODE = process.env.REACT_APP_DEMO_MODE !== 'false';
