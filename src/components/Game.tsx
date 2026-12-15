import { useEffect, useMemo, useState } from 'react';
import { lifeBits, missJokes, ships } from '../content';
import { fire, isSunk, key, loadGame, newGame, saveGame, showAll, type GameState } from '../game';
import { Board } from './Board';
import { SeaMoodSwitch } from './Fidgets';
import { ShipArt } from './ShipArt';

function message(state: GameState) {
  const last = state.last;
  switch (last.type) {
    case 'miss':
      return { title: missJokes[last.n % missJokes.length], body: 'Nothing in that square. Seven ships are still out there somewhere.' };
    case 'again':
      return { title: 'Already fired there', body: 'Same square, same answer. Try somewhere new.' };
    case 'hit':
      return { title: 'Hit!', body: "Something's out there, and it's bigger than one square. Keep going." };
    case 'sunk': {
      const s = ships.find((x) => x.id === last.id)!;
      return { title: `You sank ${s.name}!`, body: 'Down it goes. Here is what you just found:', ship: s };
    }
    case 'win': {
      const s = ships.find((x) => x.id === last.id)!;
      return {
        title: 'You sank the whole fleet!',
        body: 'Admiral level. Tell me on LinkedIn how many shots it took. Here is the last one you got:',
        ship: s,
      };
    }
    case 'life': {
      const b = lifeBits.find((x) => x.id === last.id)!;
      return { title: `Washed ashore: ${b.title}`, body: "Not a ship, but it's still me.", life: b.body };
    }
    case 'all':
      return {
        title: "Fine, here's everything",
        body: 'No judgement, recruiters are busy. Every ship and every bit of me is on the board, and the plain list is just below.',
      };
    default:
      return { title: 'Fresh sea', body: 'Pick any square. Seven ships and seven bits of me are hiding out there.' };
  }
}

export function Game() {
  const [state, setState] = useState<GameState>(() => loadGame());
  useEffect(() => saveGame(state), [state]);

  const fired = useMemo(() => new Set(state.fired), [state.fired]);
  const sunkCount = ships.filter((s) => isSunk(s, fired)).length;
  const foundCount = lifeBits.filter((b) => fired.has(key(b.r, b.c))).length;
  const msg = message(state);

  return (
    <section className="game" aria-labelledby="game-title">
      <h2 id="game-title" className="visually-hidden">
        Sea battle
      </h2>
      <div className="game-bar">
        <div className="score">
          <span className="score-chip">
            shots fired <b>{state.fired.length}</b>
          </span>
          <span className="score-chip is-sand">
            ships sunk <b>{sunkCount}/{ships.length}</b>
          </span>
          <span className="score-chip is-navy">
            bits of me <b>{foundCount}/{lifeBits.length}</b>
          </span>
          <SeaMoodSwitch />
        </div>
        <div className="game-buttons">
          <button type="button" className="btn" onClick={() => setState(newGame())}>
            New game
          </button>
          <button type="button" className="btn is-coral" onClick={() => setState((s) => showAll(s))}>
            Just show me everything
          </button>
        </div>
      </div>

      <div className="game-main">
        <div>
          <Board fired={fired} onFire={(r, c) => setState((s) => fire(s, r, c))} />
          <ul className="legend mono">
            <li>
              <span className="lg-miss" />
              miss
            </li>
            <li>
              <span className="lg-hit" />
              hit
            </li>
            <li>
              <svg viewBox="0 0 30 16" width="30" height="16" aria-hidden="true">
                <path d="M2 5 H29 Q26 15 20 15 H7 Q3 15 2 5 Z" fill="#13225A" />
                <rect x="4" y="7" width="22" height="2" fill="#FF5A4E" />
              </svg>
              sunk ship = a project
            </li>
            <li>
              <span className="lg-life" aria-hidden="true">
                ✦
              </span>
              a bit of me
            </li>
          </ul>
        </div>

        <div className="log">
          <span className="caps">Captain's log · shot {state.fired.length}</span>
          <div aria-live="polite" className="log-live">
            <h3 className="log-title">{msg.title}</h3>
            <p className="log-body">{msg.body}</p>
          </div>

          {msg.ship && (
            <div className="card log-ship">
              <div className="log-ship-sea">
                <ShipArt length={msg.ship.cells.length} name={msg.ship.name} className="log-ship-art" />
              </div>
              <div className="log-ship-head">
                <span className="log-ship-name">{msg.ship.name}</span>
                <span className="mono size-tag">{msg.ship.cells.length} squares</span>
              </div>
              <span className="caps">{msg.ship.tag}</span>
              <p>{msg.ship.blurb}</p>
              <a className="go" href={msg.ship.href} target="_blank" rel="noreferrer">
                See it on GitHub →
              </a>
            </div>
          )}

          {msg.life && (
            <div className="log-life">
              <span aria-hidden="true">✦</span>
              <p>{msg.life}</p>
            </div>
          )}

          <div className="fleet">
            <span className="caps">
              The fleet · {sunkCount} of {ships.length} sunk
            </span>
            <ul>
              {ships.map((s) => {
                const sk = isSunk(s, fired);
                return (
                  <li key={s.id} className={sk ? 'is-sunk' : undefined}>
                    <span>{s.name}</span>
                    <span className="fleet-squares" aria-label={sk ? 'sunk' : `${s.cells.filter(([r, c]) => fired.has(key(r, c))).length} of ${s.cells.length} hit`}>
                      {s.cells.map(([r, c]) => (
                        <span key={key(r, c)} className={fired.has(key(r, c)) ? (sk ? 'sq-sunk' : 'sq-hit') : undefined} />
                      ))}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="ashore">
            <span className="caps">
              Washed ashore · {foundCount} of {lifeBits.length} bits of me
            </span>
            <ul>
              {lifeBits.map((b) => {
                const f = fired.has(key(b.r, b.c));
                return (
                  <li key={b.id} className={f ? 'is-found' : undefined}>
                    {f ? b.title : '???'}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
