## MUSIC WEB: A Spotify Streaming Experience

This project is a web-based streaming platform built using React that allows users to explore and play music through the Spotify Developer API.
You can access a preview of the app using this link https://miracle-oguntimehin.github.io/Music_web/

**Demo mode (default)**

The live preview runs on a bundled, fictional sample catalogue: artists, albums, playlists and covers are made up, and tracks play a short tune generated in the browser. Spotify has since removed or restricted most of the endpoints this app uses (`/browse/*`, `/recommendations`) for development-mode apps, so demo mode keeps every page working. The sample data lives in `frontend/src/demo` and is served through an axios interceptor, so the components still call the Spotify Web API exactly as before.

To use the real Spotify API instead, build with `REACT_APP_DEMO_MODE=false`.

**Features:**

* **Search for music:** Search for songs, artists, and albums using the Spotify API.
* **Browse popular music:** Discover trending music based on Spotify's recommendations.
* **Play music:** Play individual songs or entire albums.
* (Optional) User Authentication: Allow users to connect their Spotify accounts for personalized recommendations and playlists (requires additional Spotify API setup).

**Technologies:**

* React TSX: JavaScript library for building user interfaces.
* Spotify Developer API: Provides access to Spotify's music library and playback functionality.
* (Optional) Additional libraries for user authentication, styling, etc. (antd, bootstrap)

**Getting Started**

1. **Clone this repository** and install dependencies: `cd frontend && npm install`.
2. **Run it:** `npm start`, then open http://localhost:3000/Music_web (demo mode, no Spotify account needed).
3. **Deploy to GitHub Pages:** `npm run deploy` (builds and pushes `build/` to the `gh-pages` branch).

**Using the real Spotify API (optional)**

1. Create an app in the [Spotify Developer dashboard](https://developer.spotify.com/) to get a Client ID and Client Secret.
2. Add redirect URIs for every place the app runs, e.g. `https://miracle-oguntimehin.github.io/Music_web/` and `http://127.0.0.1:3000/Music_web/` (Spotify no longer accepts `localhost`; open the dev server via 127.0.0.1).
3. Start or build with `REACT_APP_DEMO_MODE=false`, then log in with your Client ID and Secret from the home page.

**Contributing**

We welcome contributions to this project! Please refer to the CONTRIBUTING.md file for guidelines on how to contribute.

**License**

This project is licensed under the MIT License. See the LICENSE file for details.

**Disclaimer**

This project is for educational purposes only and is not affiliated with Spotify in any official capacity.
