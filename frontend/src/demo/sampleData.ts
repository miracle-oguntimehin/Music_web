// Fictional sample catalogue used in demo mode. Artists, albums and tracks are made up.
import { avatarArt, coverArt } from './covers';
import { hash, shuffled } from './random';

type Mood = 'happy' | 'sad' | 'chill' | 'energetic' | 'romantic' | 'focus' | 'party' | 'sleepy';

interface ArtistDef { id: string; name: string; genres: string[]; followers: number; popularity: number }
interface AlbumDef { id: string; name: string; artist: string; year: number; moods: Mood[]; tracks: string[] }
interface PlaylistDef { id: string; name: string; description: string; categories: string[]; genres?: string[]; moods?: Mood[]; featured?: boolean }

const ARTISTS: ArtistDef[] = [
  { id: 'lagos-lights', name: 'Lagos Lights', genres: ['afrobeats', 'dance', 'afro-fusion'], followers: 1840211, popularity: 82 },
  { id: 'neon-atlas', name: 'Neon Atlas', genres: ['pop', 'dance', 'synth-pop'], followers: 2310455, popularity: 86 },
  { id: 'velvet-harbor', name: 'Velvet Harbor', genres: ['indie', 'alternative', 'acoustic'], followers: 412980, popularity: 64 },
  { id: 'midnight-static', name: 'Midnight Static', genres: ['electronic', 'synth-pop', 'house'], followers: 690312, popularity: 71 },
  { id: 'golden-fern', name: 'Golden Fern', genres: ['r-n-b', 'soul'], followers: 958004, popularity: 75 },
  { id: 'blue-lantern-trio', name: 'Blue Lantern Trio', genres: ['jazz', 'piano'], followers: 156720, popularity: 55 },
  { id: 'iron-meridian', name: 'Iron Meridian', genres: ['rock', 'alternative'], followers: 1203377, popularity: 77 },
  { id: 'static-bloom', name: 'Static Bloom', genres: ['hip-hop', 'rap'], followers: 1577840, popularity: 80 },
  { id: 'low-tide-collective', name: 'Low Tide Collective', genres: ['lo-fi', 'chill', 'study'], followers: 845190, popularity: 69 },
  { id: 'kora-and-keys', name: 'Kora & Keys', genres: ['afro-fusion', 'world-music', 'acoustic'], followers: 233415, popularity: 58 },
  { id: 'pulse-theory', name: 'Pulse Theory', genres: ['edm', 'work-out', 'house'], followers: 1102938, popularity: 76 },
  { id: 'northern-glass', name: 'Northern Glass', genres: ['ambient', 'sleep', 'piano'], followers: 377602, popularity: 61 },
  { id: 'saffron-skies', name: 'Saffron Skies', genres: ['r-n-b', 'soul', 'pop'], followers: 1420117, popularity: 79 },
];

const ALBUMS: AlbumDef[] = [
  { id: 'third-mainland', name: 'Third Mainland', artist: 'lagos-lights', year: 2024, moods: ['happy', 'party', 'energetic'],
    tracks: ['Danfo Dreams', 'Island Heat', 'Owambe Saturday', 'Lekki Sunset', 'Gbedu Mode', 'Back to Yaba'] },
  { id: 'harmattan-season', name: 'Harmattan Season', artist: 'lagos-lights', year: 2023, moods: ['romantic', 'chill', 'happy'],
    tracks: ['Dust & Gold', 'Slow Whine', 'Ireti', 'Calabash Love', 'Night Market', 'Homecoming'] },
  { id: 'satellite-hearts', name: 'Satellite Hearts', artist: 'neon-atlas', year: 2024, moods: ['happy', 'party', 'romantic'],
    tracks: ['Satellite Hearts', 'Glitter Weather', 'Call Me Tonight', 'Summer in Reverse', 'Paper Planes', 'Afterglow'] },
  { id: 'bright-side-radio', name: 'Bright Side Radio', artist: 'neon-atlas', year: 2022, moods: ['happy', 'energetic'],
    tracks: ['Bright Side', 'Bubblegum Sky', 'Run Run Run', 'Say It Twice', 'Polaroid', 'Neon Rain'] },
  { id: 'quiet-coastlines', name: 'Quiet Coastlines', artist: 'velvet-harbor', year: 2023, moods: ['sad', 'chill'],
    tracks: ['Lighthouse Keeper', 'Saltwater Letters', 'Ferris Wheel', 'Small Town Static', 'Driftwood', 'Harbor Lights'] },
  { id: 'signal-loss', name: 'Signal Loss', artist: 'midnight-static', year: 2024, moods: ['energetic', 'focus', 'party'],
    tracks: ['Signal Loss', 'Midnight Drive', 'Chrome Garden', 'Low Orbit', 'Afterhours', 'Pulse Width'] },
  { id: 'honey-and-smoke', name: 'Honey & Smoke', artist: 'golden-fern', year: 2023, moods: ['romantic', 'chill'],
    tracks: ['Honey & Smoke', 'Slow Burn', 'Late Calls', 'Velvet Room', 'Stay a While', 'Sunday Morning'] },
  { id: 'rainy-day-standards', name: 'Rainy Day Standards', artist: 'blue-lantern-trio', year: 2021, moods: ['chill', 'focus', 'sad'],
    tracks: ['Rain on 7th Avenue', 'Blue Lantern Waltz', 'Coffee at Midnight', 'Brushes & Brass', 'Lazy Sunday Swing', 'Last Train Home'] },
  { id: 'feedback-loop', name: 'Feedback Loop', artist: 'iron-meridian', year: 2024, moods: ['energetic', 'sad'],
    tracks: ['Feedback Loop', 'Thunder Road Trip', 'Broken Compass', 'Wildfire', 'Amplifier', 'Ghost Town Anthem'] },
  { id: 'concrete-gardens', name: 'Concrete Gardens', artist: 'static-bloom', year: 2024, moods: ['energetic', 'party'],
    tracks: ['Concrete Gardens', 'Big Dreams Small Room', 'Corner Store Kings', 'Rooftop Cypher', 'Uptown Shuffle', 'Gold Chain Prayers'] },
  { id: 'study-sessions-2', name: 'Study Sessions Vol. 2', artist: 'low-tide-collective', year: 2024, moods: ['focus', 'chill', 'sleepy'],
    tracks: ['Library Rain', 'Pencil Sketches', 'Warm Tea', 'Window Seat', 'Late Bus', 'Notebook Margins'] },
  { id: 'strings-of-the-sahel', name: 'Strings of the Sahel', artist: 'kora-and-keys', year: 2022, moods: ['chill', 'happy', 'focus'],
    tracks: ['Desert Bloom', 'Kora Sunrise', 'River Niger', 'Market Day', 'Ancestors Dance', 'Evening Prayer'] },
  { id: 'max-reps', name: 'Max Reps', artist: 'pulse-theory', year: 2024, moods: ['energetic', 'party'],
    tracks: ['Max Reps', 'Sprint Mode', 'Heart Rate', 'Overdrive', 'Final Set', 'Cooldown'] },
  { id: 'still-water', name: 'Still Water', artist: 'northern-glass', year: 2023, moods: ['sleepy', 'chill', 'sad'],
    tracks: ['Still Water', 'Snowfield', 'Slow Clouds', 'Aurora Hum', 'Deep Pines', 'Dreaming Tide'] },
  { id: 'golden-hour-letters', name: 'Golden Hour Letters', artist: 'saffron-skies', year: 2024, moods: ['romantic', 'happy'],
    tracks: ['Golden Hour', 'Love Language', 'Candlelight', 'Dancing in the Kitchen', 'Two of Us', 'Forever Kind'] },
];

const CATEGORIES = [
  { id: 'afro', name: 'Afrobeats' }, { id: 'pop', name: 'Pop' }, { id: 'hiphop', name: 'Hip-Hop' },
  { id: 'chill', name: 'Chill' }, { id: 'workout', name: 'Workout' }, { id: 'focus', name: 'Focus' },
  { id: 'party', name: 'Party' }, { id: 'rnb', name: 'R&B' }, { id: 'rock', name: 'Rock' },
  { id: 'jazz', name: 'Jazz' }, { id: 'electronic', name: 'Electronic' }, { id: 'indie', name: 'Indie' },
  { id: 'sleep', name: 'Sleep' }, { id: 'romance', name: 'Romance' }, { id: 'mood', name: 'Mood' },
];

const PLAYLISTS: PlaylistDef[] = [
  { id: 'afrobeats-heat', name: 'Afrobeats Heat', description: 'The hottest Afrobeats grooves right now.', categories: ['afro', 'party'], genres: ['afrobeats', 'afro-fusion'], featured: true },
  { id: 'naija-nights', name: 'Naija Nights', description: 'Owambe energy from sunset to sunrise.', categories: ['afro', 'party'], genres: ['afrobeats', 'dance'] },
  { id: 'pop-rising', name: 'Pop Rising', description: 'Fresh pop picks with big choruses.', categories: ['pop'], genres: ['pop', 'synth-pop'], featured: true },
  { id: 'feel-good-pop', name: 'Feel-Good Pop', description: 'Instant mood boost, no skips.', categories: ['pop', 'mood'], moods: ['happy'] },
  { id: 'hip-hop-central', name: 'Hip-Hop Central', description: 'Beats and bars from the block.', categories: ['hiphop'], genres: ['hip-hop', 'rap'], featured: true },
  { id: 'rooftop-rap', name: 'Rooftop Rap', description: 'City lights and heavy 808s.', categories: ['hiphop', 'party'], genres: ['hip-hop', 'edm'] },
  { id: 'lofi-study-desk', name: 'Lo-Fi Study Desk', description: 'Soft beats to keep you in the zone.', categories: ['focus', 'chill'], genres: ['lo-fi', 'jazz'], featured: true },
  { id: 'deep-focus-flow', name: 'Deep Focus Flow', description: 'Calm instrumentals for deep work.', categories: ['focus'], moods: ['focus'] },
  { id: 'sunday-chill', name: 'Sunday Chill', description: 'Slow mornings and easy listening.', categories: ['chill', 'mood'], moods: ['chill'], featured: true },
  { id: 'gym-power-hour', name: 'Gym Power Hour', description: 'High tempo fuel for heavy lifts.', categories: ['workout'], genres: ['edm', 'work-out', 'hip-hop'], featured: true },
  { id: 'cardio-rush', name: 'Cardio Rush', description: 'Keep the pace up with non-stop energy.', categories: ['workout'], moods: ['energetic'] },
  { id: 'friday-night-party', name: 'Friday Night Party', description: 'Turn it up, the weekend starts now.', categories: ['party'], moods: ['party'], featured: true },
  { id: 'rnb-slow-jams', name: 'R&B Slow Jams', description: 'Smooth vocals for late nights.', categories: ['rnb', 'romance'], genres: ['r-n-b', 'soul'] },
  { id: 'soulful-sundays', name: 'Soulful Sundays', description: 'Warm soul and modern R&B.', categories: ['rnb'], genres: ['soul', 'r-n-b'] },
  { id: 'rock-anthems', name: 'Rock Anthems', description: 'Loud guitars, louder choruses.', categories: ['rock'], genres: ['rock', 'alternative'], featured: true },
  { id: 'late-night-jazz', name: 'Late Night Jazz', description: 'Brushes, brass and dim lights.', categories: ['jazz'], genres: ['jazz', 'piano'] },
  { id: 'coffeehouse-jazz', name: 'Coffeehouse Jazz', description: 'Background jazz for your coffee break.', categories: ['jazz', 'focus'], genres: ['jazz', 'lo-fi'] },
  { id: 'electronic-pulse', name: 'Electronic Pulse', description: 'Synths, basslines and big drops.', categories: ['electronic'], genres: ['electronic', 'house', 'edm'] },
  { id: 'night-drive-synths', name: 'Night Drive Synths', description: 'Retro synths for empty highways.', categories: ['electronic', 'mood'], genres: ['synth-pop', 'electronic'] },
  { id: 'indie-discoveries', name: 'Indie Discoveries', description: 'Hand-picked indie and alternative.', categories: ['indie'], genres: ['indie', 'alternative', 'acoustic'], featured: true },
  { id: 'sleep-sounds', name: 'Sleep Sounds', description: 'Drift off with gentle ambient textures.', categories: ['sleep'], genres: ['ambient', 'sleep'] },
  { id: 'calm-waters', name: 'Calm Waters', description: 'Unwind, breathe out, let go.', categories: ['sleep', 'chill'], moods: ['sleepy', 'chill'] },
  { id: 'date-night', name: 'Date Night', description: 'Candlelit grooves for two.', categories: ['romance', 'rnb'], moods: ['romantic'] },
  { id: 'rainy-day-blues', name: 'Rainy Day Blues', description: 'For when the sky matches your mood.', categories: ['mood', 'indie'], moods: ['sad'] },
];

// ---------------------------------------------------------------------------
// Derived catalogue

interface TrackRec {
  id: string; name: string; album: AlbumDef; artist: ArtistDef;
  trackNumber: number; durationMs: number; popularity: number; genres: string[]; moods: Mood[];
}

const artistById = new Map(ARTISTS.map((a) => [a.id, a]));
const albumById = new Map(ALBUMS.map((a) => [a.id, a]));
const playlistById = new Map(PLAYLISTS.map((p) => [p.id, p]));
const artistOf = (album: AlbumDef) => artistById.get(album.artist) as ArtistDef;

const TRACKS: TrackRec[] = ALBUMS.flatMap((album) =>
  album.tracks.map((name, i) => {
    const id = `${album.id}-${i + 1}`;
    const h = hash(id);
    return {
      id, name, album, artist: artistOf(album), trackNumber: i + 1,
      durationMs: 140000 + (h % 130000), // 2:20 – 4:30
      popularity: 40 + (h % 55),
      genres: artistOf(album).genres,
      moods: album.moods,
    };
  }),
);
const trackById = new Map(TRACKS.map((t) => [t.id, t]));

const playlistTracks = (p: PlaylistDef): TrackRec[] => {
  const matches = TRACKS.filter(
    (t) => p.genres?.some((g) => t.genres.includes(g)) || p.moods?.some((m) => t.moods.includes(m)),
  );
  return shuffled(matches, p.id).slice(0, 18);
};

export const GENRES = Array.from(new Set(ARTISTS.flatMap((a) => a.genres))).sort();

// ---------------------------------------------------------------------------
// Spotify Web API shaped objects (only the fields the app reads, plus a few for realism)

const DEMO_URL = { spotify: '#' };
const albumImage = (a: AlbumDef) => [{ url: coverArt(a.id, a.name, artistOf(a).name, ALBUMS.indexOf(a)), height: 300, width: 300 }];
const artistRef = (a: ArtistDef) => ({ id: a.id, name: a.name, type: 'artist', uri: `demo:artist:${a.id}`, href: '', external_urls: DEMO_URL });

export const toArtist = (a: ArtistDef) => ({
  ...artistRef(a),
  followers: { href: null, total: a.followers },
  genres: a.genres,
  images: [{ url: avatarArt(a.id, a.name), height: 300, width: 300 }],
  popularity: a.popularity,
});

export const toAlbum = (a: AlbumDef) => ({
  id: a.id, name: a.name, album_type: 'album', type: 'album', uri: `demo:album:${a.id}`, href: '',
  artists: [artistRef(artistOf(a))],
  images: albumImage(a),
  release_date: `${a.year}-01-01`,
  total_tracks: a.tracks.length,
  external_urls: DEMO_URL,
});

export const toTrack = (t: TrackRec) => ({
  id: t.id, name: t.name, type: 'track', uri: `demo:track:${t.id}`, href: '',
  album: { album_type: 'album', id: t.album.id, name: t.album.name, artists: [artistRef(t.artist)], images: albumImage(t.album), external_urls: DEMO_URL },
  artists: [artistRef(t.artist)],
  available_markets: [], disc_number: 1, duration_ms: t.durationMs, explicit: false,
  external_ids: { isrc: '' }, external_urls: DEMO_URL, is_local: false,
  popularity: t.popularity, preview_url: null, track_number: t.trackNumber,
});

export const toPlaylist = (p: PlaylistDef) => ({
  collaborative: false, description: p.description, external_urls: DEMO_URL, href: '', id: p.id,
  images: [{ url: coverArt(p.id, p.name, 'Music Web', PLAYLISTS.indexOf(p) + 1), height: null, width: null }],
  name: p.name,
  owner: { display_name: 'Music Web', external_urls: DEMO_URL, href: '', id: 'musicweb', type: 'user', uri: 'demo:user:musicweb' },
  primary_color: null, public: true, snapshot_id: 'demo',
  tracks: { href: '', total: playlistTracks(p).length },
  type: 'playlist', uri: `demo:playlist:${p.id}`,
});

export const toCategory = (c: { id: string; name: string }) => ({
  href: '', id: c.id, name: c.name, icons: [{ url: coverArt(`cat-${c.id}`, c.name, undefined, CATEGORIES.indexOf(c) + 2), height: 300, width: 300 }],
});

// ---------------------------------------------------------------------------
// Queries used by the mock API and the demo pages

export const sample = {
  categories: () => CATEGORIES.map(toCategory),
  category: (id: string) => CATEGORIES.find((c) => c.id === id),
  categoryPlaylists: (id: string) => PLAYLISTS.filter((p) => p.categories.includes(id)).map(toPlaylist),
  featuredPlaylists: () => PLAYLISTS.filter((p) => p.featured).map(toPlaylist),
  newReleases: (limit = 20) =>
    ALBUMS.slice().sort((a, b) => b.year - a.year).slice(0, limit).map(toAlbum),
  recommendations: (genre: string, limit = 20) => {
    const own = TRACKS.filter((t) => t.genres.includes(genre));
    const rest = shuffled(TRACKS.filter((t) => !own.includes(t)), genre);
    return [...shuffled(own, genre), ...rest].slice(0, Math.max(limit, 1)).map(toTrack);
  },

  // Text search over names, artists, genres, and mood words ("happy", "tired", "hyped"...)
  search: (query: string, limit = 8) => {
    const words = query.toLowerCase().split(/[^a-z0-9&-]+/).filter((w) => w.length > 1);
    const moods = new Set<Mood>(words.flatMap((w) => MOOD_WORDS[w] ?? []));
    const hit = (...fields: string[]) =>
      words.some((w) => fields.some((f) => f.toLowerCase().includes(w)));

    let tracks = TRACKS.filter((t) => hit(t.name, t.album.name, t.artist.name, ...t.genres) || t.moods.some((m) => moods.has(m)));
    let albums = ALBUMS.filter((a) => hit(a.name, artistOf(a).name, ...artistOf(a).genres) || a.moods.some((m) => moods.has(m)));
    let artists = ARTISTS.filter((a) => hit(a.name, ...a.genres) || ALBUMS.some((al) => al.artist === a.id && al.moods.some((m) => moods.has(m))));
    let playlists = PLAYLISTS.filter((p) => hit(p.name, p.description, ...(p.genres ?? [])) || (p.moods ?? []).some((m) => moods.has(m)));

    // Nothing matched: still show something, so the demo never looks empty
    if (!tracks.length && !albums.length && !artists.length && !playlists.length) {
      tracks = shuffled(TRACKS, query);
      albums = shuffled(ALBUMS, query);
      artists = shuffled(ARTISTS, query);
      playlists = shuffled(PLAYLISTS, query);
    }
    const page = <T, R>(items: T[], map: (x: T) => R) => ({ items: shuffled(items, query).slice(0, limit).map(map), total: items.length });
    return {
      tracks: page(tracks, toTrack),
      albums: page(albums, toAlbum),
      artists: page(artists, toArtist),
      playlists: page(playlists, toPlaylist),
    };
  },

  // For the demo album / playlist pages
  album: (id: string) => {
    const a = albumById.get(id);
    if (!a) return null;
    return { ...toAlbum(a), tracks: TRACKS.filter((t) => t.album === a).map(toTrack) };
  },
  playlist: (id: string) => {
    const p = playlistById.get(id);
    if (!p) return null;
    return { ...toPlaylist(p), tracks: playlistTracks(p).map(toTrack) };
  },
  track: (id: string) => {
    const t = trackById.get(id);
    return t ? toTrack(t) : null;
  },
};

const MOOD_WORDS: Record<string, Mood[]> = {
  happy: ['happy'], joy: ['happy'], joyful: ['happy'], good: ['happy'], great: ['happy'], excited: ['happy', 'energetic'],
  sad: ['sad'], down: ['sad'], blue: ['sad'], lonely: ['sad'], heartbroken: ['sad', 'romantic'], moody: ['sad', 'chill'],
  chill: ['chill'], calm: ['chill'], relaxed: ['chill'], relax: ['chill'], peaceful: ['chill', 'sleepy'], mellow: ['chill'],
  energetic: ['energetic'], hyped: ['energetic', 'party'], hype: ['energetic', 'party'], pumped: ['energetic'], angry: ['energetic'], motivated: ['energetic', 'focus'],
  romantic: ['romantic'], love: ['romantic'], loved: ['romantic'], 'in-love': ['romantic'],
  focus: ['focus'], focused: ['focus'], study: ['focus'], studying: ['focus'], work: ['focus'], working: ['focus'], productive: ['focus'],
  party: ['party'], dance: ['party'], dancing: ['party'], fun: ['party', 'happy'],
  tired: ['sleepy'], sleepy: ['sleepy'], sleep: ['sleepy'], exhausted: ['sleepy', 'chill'], stressed: ['chill', 'sleepy'], anxious: ['chill'],
};
