import React, { useEffect, useRef, useState } from 'react';
import { FaPause, FaPlay } from 'react-icons/fa';
import { formatDuration } from '../playback';
import { seededRandom } from './random';
import { sample } from './sampleData';

// Sample tracks have no real audio, so each one gets a short chord loop generated in the
// browser (Web Audio), seeded from its id: same track, same tune.
const MAJOR = [0, 2, 4, 5, 7, 9, 11];
const MINOR = [0, 2, 3, 5, 7, 8, 10];
const PROGRESSIONS = [[0, 4, 5, 3], [5, 3, 0, 4], [0, 5, 3, 4], [1, 4, 0, 5], [0, 3, 4, 3]];
const ARPEGGIOS = [[0, 1, 2, 3, 2, 1, 0, 1], [0, 2, 1, 2, 3, 2, 1, 2], [0, 1, 2, 1, 3, 1, 2, 1], [3, 2, 1, 0, 1, 2, 3, 2]];
const LOOKAHEAD_S = 1.5; // generous, so throttled timers in background tabs don't leave gaps

const midiToHz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

class LoopSynth {
  private ctx: AudioContext;
  private out: GainNode;
  private timer = 0;
  private nextNote = 0;
  private step = 0;
  private clockStart = 0;
  private readonly bars: number[][];
  private readonly arpeggio: number[];
  private readonly eighth: number;
  private readonly wave: OscillatorType;

  constructor(seed: string) {
    const rand = seededRandom(seed);
    const scale = rand() < 0.6 ? MAJOR : MINOR;
    const root = 55 + Math.floor(rand() * 9);
    const degree = (d: number) => root + scale[d % 7] + 12 * Math.floor(d / 7);
    const progression = PROGRESSIONS[Math.floor(rand() * PROGRESSIONS.length)];
    this.bars = progression.map((d) => [degree(d), degree(d + 2), degree(d + 4), degree(d) + 12]);
    this.arpeggio = ARPEGGIOS[Math.floor(rand() * ARPEGGIOS.length)];
    this.eighth = 60 / (80 + Math.floor(rand() * 40)) / 2;
    this.wave = rand() < 0.5 ? 'triangle' : 'sine';

    const Ctx: typeof AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    this.ctx = new Ctx();
    this.out = this.ctx.createGain();
    this.out.gain.value = 0.12;
    this.out.connect(this.ctx.destination);
  }

  get running() {
    return this.ctx.state === 'running';
  }

  // Seconds of playback; the AudioContext clock stops while suspended.
  get elapsed() {
    return this.ctx.currentTime - this.clockStart;
  }

  start() {
    this.clockStart = this.ctx.currentTime;
    this.nextNote = this.ctx.currentTime + 0.05;
    this.schedule();
    this.timer = window.setInterval(this.schedule, 100);
  }

  restartClock() {
    this.clockStart = this.ctx.currentTime;
  }

  pause = () => this.ctx.suspend();
  resume = () => this.ctx.resume();

  close() {
    window.clearInterval(this.timer);
    this.ctx.close();
  }

  private tone(freq: number, at: number, length: number, type: OscillatorType, level: number) {
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    env.gain.setValueAtTime(0.0001, at);
    env.gain.exponentialRampToValueAtTime(level, at + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(env).connect(this.out);
    osc.start(at);
    osc.stop(at + length + 0.05);
  }

  private schedule = () => {
    while (this.nextNote < this.ctx.currentTime + LOOKAHEAD_S) {
      const chord = this.bars[Math.floor(this.step / 8) % this.bars.length];
      const beat = this.step % 8;
      this.tone(midiToHz(chord[this.arpeggio[beat]]), this.nextNote, this.eighth * 1.8, this.wave, 0.6);
      if (beat === 0) this.tone(midiToHz(chord[0] - 24), this.nextNote, this.eighth * 7, 'sine', 0.9);
      this.nextNote += this.eighth;
      this.step++;
    }
  };
}

interface DemoPlayerProps {
  trackId: string;
  onClose: () => void;
}

const DemoPlayer: React.FC<DemoPlayerProps> = ({ trackId, onClose }) => {
  const track = sample.track(trackId);
  const durationMs = track?.duration_ms ?? 0;
  const synth = useRef<LoopSynth | null>(null);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!durationMs) return;
    const s = new LoopSynth(trackId);
    synth.current = s;
    s.start(); // stays suspended if the browser blocks autoplay; the play button resumes it
    setElapsed(0);
    const tick = window.setInterval(() => {
      if (s.elapsed * 1000 >= durationMs) {
        s.pause();
        s.restartClock();
      }
      setPlaying(s.running);
      setElapsed(Math.min(s.elapsed, durationMs / 1000));
    }, 250);
    return () => {
      window.clearInterval(tick);
      s.close();
      synth.current = null;
    };
  }, [trackId, durationMs]);

  // Unknown id (e.g. left over from an older version of the app): show nothing.
  if (!track) return null;

  const toggle = () => {
    const s = synth.current;
    if (!s) return;
    (s.running ? s.pause() : s.resume()).then(() => setPlaying(s.running));
  };

  const progress = Math.min(100, (elapsed * 1000 * 100) / durationMs);

  return (
    <div className="track-player demo-player" title="Sample track: the audio is generated in your browser">
      <img src={track.album.images[0].url} alt="" className="demo-player-cover" />
      <div className="demo-player-meta">
        <strong>{track.name}</strong>
        <span>{track.artists.map((a) => a.name).join(', ')} · {track.album.name}</span>
      </div>
      <button type="button" className="demo-player-toggle" onClick={toggle} title={playing ? 'Pause' : 'Play'}>
        {playing ? <FaPause /> : <FaPlay />}
      </button>
      <div className="demo-player-progress">
        <span>{formatDuration(elapsed * 1000)}</span>
        <div className="demo-player-bar"><div style={{ width: `${progress}%` }} /></div>
        <span>{formatDuration(durationMs)}</span>
      </div>
      <button className="x" title="close the player" type="button" onClick={onClose}> X </button>
    </div>
  );
};

export default DemoPlayer;
