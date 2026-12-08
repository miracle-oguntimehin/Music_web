// Spotify only accepts the exact redirect URI registered on the app, so build it
// from wherever the app is actually served (e.g. https://<user>.github.io/Music_web/).
// Note: Spotify no longer accepts "localhost"; for local dev use http://127.0.0.1:3000.
export const SPOTIFY_REDIRECT_URI = `${window.location.origin}${process.env.PUBLIC_URL}/`;
