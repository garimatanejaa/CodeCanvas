import { useRef, useState, type KeyboardEvent } from 'react';
import { ships } from '../content';
import { cellLabel, cellStatus, COLS, isSunk, shipPlacement, SIZE } from '../game';
import { ShipArt } from './ShipArt';

interface Props {
  fired: Set<string>;
  onFire: (r: number, c: number) => void;
}

export function Board({ fired, onFire }: Props) {
  const [focus, setFocus] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (e: KeyboardEvent, i: number) => {
    const r = Math.floor(i / SIZE);
    const c = i % SIZE;
    let next = i;
    if (e.key === 'ArrowRight') next = r * SIZE + Math.min(SIZE - 1, c + 1);
    else if (e.key === 'ArrowLeft') next = r * SIZE + Math.max(0, c - 1);
    else if (e.key === 'ArrowDown') next = Math.min(SIZE - 1, r + 1) * SIZE + c;
    else if (e.key === 'ArrowUp') next = Math.max(0, r - 1) * SIZE + c;
    else if (e.key === 'Home') next = r * SIZE;
    else if (e.key === 'End') next = r * SIZE + SIZE - 1;
    else return;
    e.preventDefault();
    setFocus(next);
    refs.current[next]?.focus();
  };

  const sunk = ships.filter((s) => isSunk(s, fired));

  return (
    <div className="board">
      <div className="board-cols" aria-hidden="true">
        {COLS.split('').map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
      <div className="board-rows" aria-hidden="true">
        {Array.from({ length: SIZE }, (_, i) => (
          <span key={i}>{i + 1}</span>
        ))}
      </div>
      <div className="sea" role="group" aria-label="Sea battle board, 10 by 10. Use the arrow keys to move and Enter to fire.">
        <div className="sea-waves" aria-hidden="true" />
        <div className="sea-cells">
          {Array.from({ length: SIZE * SIZE }, (_, i) => {
            const r = Math.floor(i / SIZE);
            const c = i % SIZE;
            const status = cellStatus(r, c, fired);
            return (
              <button
                key={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                type="button"
                className={`cell cell-${status}`}
                tabIndex={i === focus ? 0 : -1}
                aria-label={cellLabel(r, c, fired)}
                onClick={() => {
                  setFocus(i);
                  onFire(r, c);
                }}
                onKeyDown={(e) => move(e, i)}
              >
                {status === 'life' && <span aria-hidden="true">✦</span>}
              </button>
            );
          })}
        </div>
        <div className="sea-ships" aria-hidden="true">
          {sunk.map((s) => {
            const p = shipPlacement(s);
            return (
              <div
                key={s.id}
                className={`sunk-ship${p.vertical ? ' is-vertical' : ''}`}
                style={{
                  ['--r' as string]: p.row,
                  ['--c' as string]: p.col,
                  ['--n' as string]: p.length,
                }}
              >
                <ShipArt length={p.length} name={s.name} className="sunk-ship-art" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
