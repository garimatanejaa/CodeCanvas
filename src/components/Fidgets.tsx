import { useEffect, useState } from 'react';
import { bottleNotes } from '../content';

export type SeaMood = 'calm' | 'choppy' | 'storm';
const MOODS: SeaMood[] = ['calm', 'choppy', 'storm'];
const MOOD_KEY = 'codecanvas-sea-mood';

function readMood(): SeaMood {
  try {
    const m = localStorage.getItem(MOOD_KEY);
    if (m === 'calm' || m === 'choppy' || m === 'storm') return m;
  } catch {
    /* storage can be blocked */
  }
  return 'choppy';
}

/** Calm, choppy or storm. The page's CSS reads the mood from <html data-sea>. */
export function SeaMoodSwitch() {
  const [mood, setMood] = useState<SeaMood>(readMood);
  useEffect(() => {
    document.documentElement.dataset.sea = mood;
    try {
      localStorage.setItem(MOOD_KEY, mood);
    } catch {
      /* ignore */
    }
  }, [mood]);
  return (
    <div className="sea-mood" role="radiogroup" aria-label="Sea mood">
      <span className="sea-mood-label">sea</span>
      {MOODS.map((m) => (
        <button key={m} type="button" role="radio" aria-checked={m === mood} onClick={() => setMood(m)}>
          {m}
        </button>
      ))}
    </div>
  );
}

let audio: AudioContext | null = null;
function popSound() {
  try {
    const A = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!A) return;
    audio = audio ?? new A();
    const ac = audio;
    const o = ac.createOscillator();
    const g = ac.createGain();
    const t = ac.currentTime;
    o.type = 'triangle';
    o.frequency.setValueAtTime(520 + Math.random() * 260, t);
    o.frequency.exponentialRampToValueAtTime(90, t + 0.08);
    g.gain.setValueAtTime(0.18, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
    o.connect(g);
    g.connect(ac.destination);
    o.start(t);
    o.stop(t + 0.12);
  } catch {
    /* sound is a bonus */
  }
}

const BUBBLES = 42;

function BubbleWrap() {
  const [popped, setPopped] = useState<Set<number>>(() => new Set());
  const pop = (i: number) => {
    if (popped.has(i)) return;
    popSound();
    setPopped((p) => new Set(p).add(i));
  };
  const n = popped.size;
  const line = n === BUBBLES ? `All ${BUBBLES} popped. Very productive.` : n ? `${n} of ${BUBBLES} popped` : `${BUBBLES} bubbles, zero responsibilities`;
  return (
    <div className="bubble-area">
      <div className="card bubble-wrap" role="group" aria-label="Bubble wrap">
        {Array.from({ length: BUBBLES }, (_, i) => {
          const p = popped.has(i);
          return (
            <button
              key={i}
              type="button"
              className={p ? 'bubble is-popped' : 'bubble'}
              aria-label={p ? `Bubble ${i + 1}, popped` : `Pop bubble ${i + 1}`}
              aria-disabled={p}
              onClick={() => pop(i)}
            />
          );
        })}
      </div>
      <div className="bubble-bar">
        <span className="mono" aria-live="polite">
          {line}
        </span>
        <button type="button" className="refill" onClick={() => setPopped(new Set())}>
          Refill
        </button>
      </div>
    </div>
  );
}

const GLASS = ['#9ee3b8', '#bfe3f5', '#f6d7a8'];

function Bottles() {
  const [read, setRead] = useState<{ n: number; bottle: number }>({ n: 0, bottle: 0 });
  return (
    <div className="bottles">
      <div className="bottle-row">
        {GLASS.map((glass, i) => (
          <button
            key={glass}
            type="button"
            className="msg-bottle"
            style={{ animationDelay: `${i * 0.6}s` }}
            aria-label={`Open message bottle ${i + 1}`}
            onClick={() => setRead((r) => ({ n: r.n + 1, bottle: i + 1 }))}
          >
            <svg viewBox="0 0 44 96" aria-hidden="true">
              <rect x="15" y="2" width="14" height="12" rx="3" fill="#b07a3c" stroke="#13225A" strokeWidth="2.5" />
              <path
                d="M17 14 V28 Q6 36 6 50 V86 Q6 94 14 94 H30 Q38 94 38 86 V50 Q38 36 27 28 V14 Z"
                fill={glass}
                stroke="#13225A"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <g transform="rotate(-8 22 63)">
                <rect x="13" y="50" width="18" height="26" rx="2" fill="#fff6e0" stroke="#13225A" strokeWidth="2" />
                <path d="M15 58 h12 M15 64 h10 M15 70 h12" stroke="#45507A" strokeWidth="1.5" />
              </g>
            </svg>
          </button>
        ))}
      </div>
      <div className="note" aria-live="polite">
        <span className="caps">{read.n ? `Bottle ${read.bottle} says` : 'Message in a bottle'}</span>
        <p>{read.n ? bottleNotes[(read.n - 1) % bottleNotes.length] : 'Three bottles washed up. Tap one to read it.'}</p>
      </div>
    </div>
  );
}

export function ShoreLeave() {
  return (
    <section className="section wrap" id="shore" aria-labelledby="shore-title">
      <div className="section-head">
        <div>
          <span className="caps">Shore leave</span>
          <h2 id="shore-title">Before you go, fidget a little</h2>
        </div>
      </div>
      <div className="shore-grid">
        <BubbleWrap />
        <Bottles />
      </div>
    </section>
  );
}

/** Restarts a CSS animation each time `count` changes, by flipping between two identical keyframe names. */
export function replayClass(count: number) {
  if (count === 0) return '';
  return count % 2 ? 'is-a' : 'is-b';
}
