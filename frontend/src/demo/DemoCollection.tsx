import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { FaPlay } from 'react-icons/fa';
import { FaRegCirclePlay } from 'react-icons/fa6';
import { currentTrack, formatDuration, NOW_PLAYING_EVENT, playTrack } from '../playback';
import { sample } from './sampleData';

// Demo replacement for the Spotify album / playlist embeds: header plus a playable tracklist.
const DemoCollection: React.FC<{ kind: 'album' | 'playlist' }> = ({ kind }) => {
  const { id = '' } = useParams<{ id: string }>();
  const [nowPlaying, setNowPlaying] = useState(currentTrack());

  useEffect(() => {
    const update = () => setNowPlaying(currentTrack());
    window.addEventListener(NOW_PLAYING_EVENT, update);
    return () => window.removeEventListener(NOW_PLAYING_EVENT, update);
  }, []);

  const album = kind === 'album' ? sample.album(id) : null;
  const playlist = kind === 'playlist' ? sample.playlist(id) : null;
  const data = album ?? playlist;

  if (!data) {
    return (
      <div className="container mt-4">
        <h2>Not found</h2>
        <p>This {kind} isn't in the sample catalogue.</p>
      </div>
    );
  }

  const details = album
    ? `${album.artists.map((a) => a.name).join(', ')} · ${album.release_date.slice(0, 4)} · ${album.tracks.length} songs`
    : `${playlist?.description} · ${data.tracks.length} songs`;

  return (
    <div className="demo-collection">
      <div className="demo-collection-header">
        <img src={data.images[0].url} alt={data.name} />
        <div>
          <span className="demo-collection-kind">{kind}</span>
          <h1>{data.name}</h1>
          <p>{details}</p>
          <button type="button" className="btn btn-primary" onClick={() => playTrack(data.tracks[0].id)}>
            <FaPlay /> Play
          </button>
        </div>
      </div>
      <ol className="demo-tracklist">
        {data.tracks.map((t, i) => (
          <li key={t.id} className={t.id === nowPlaying ? 'playing' : ''} onClick={() => playTrack(t.id)}>
            <span className="demo-track-n">{i + 1}</span>
            <span className="demo-track-title">
              <strong>{t.name}</strong>
              <small>{t.artists.map((a) => a.name).join(', ')}{playlist ? ` · ${t.album.name}` : ''}</small>
            </span>
            <span className="demo-track-time">{formatDuration(t.duration_ms)}</span>
            <button type="button" title={`Play ${t.name}`}><FaRegCirclePlay /></button>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default DemoCollection;
