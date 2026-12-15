import { lifeBits, ships, type LifeBit, type Ship } from './content';

export const SIZE = 10;
export const COLS = 'ABCDEFGHIJ';

export type Last =
  | { type: 'new' }
  | { type: 'miss'; n: number }
  | { type: 'again' }
  | { type: 'hit' }
  | { type: 'sunk'; id: string }
  | { type: 'win'; id: string }
  | { type: 'life'; id: string }
  | { type: 'all' };

export interface GameState {
  fired: string[];
  last: Last;
}

export type CellStatus = 'open' | 'miss' | 'hit' | 'sunk' | 'life';

export const key = (r: number, c: number) => `${r}-${c}`;

const shipAt = new Map<string, Ship>();
ships.forEach((s) => s.cells.forEach(([r, c]) => shipAt.set(key(r, c), s)));
const lifeAt = new Map<string, LifeBit>();
lifeBits.forEach((b) => lifeAt.set(key(b.r, b.c), b));

export const newGame = (): GameState => ({ fired: [], last: { type: 'new' } });

export const isSunk = (ship: Ship, fired: Set<string>) => ship.cells.every(([r, c]) => fired.has(key(r, c)));

export function fire(state: GameState, r: number, c: number): GameState {
  const id = key(r, c);
  if (state.fired.includes(id)) return { fired: state.fired, last: { type: 'again' } };
  const fired = [...state.fired, id];
  const set = new Set(fired);
  const ship = shipAt.get(id);
  if (ship) {
    if (ships.every((s) => isSunk(s, set))) return { fired, last: { type: 'win', id: ship.id } };
    if (isSunk(ship, set)) return { fired, last: { type: 'sunk', id: ship.id } };
    return { fired, last: { type: 'hit' } };
  }
  const bit = lifeAt.get(id);
  if (bit) return { fired, last: { type: 'life', id: bit.id } };
  return { fired, last: { type: 'miss', n: fired.length } };
}

export function showAll(state: GameState): GameState {
  const all = [
    ...ships.flatMap((s) => s.cells.map(([r, c]) => key(r, c))),
    ...lifeBits.map((b) => key(b.r, b.c)),
  ];
  return { fired: Array.from(new Set([...state.fired, ...all])), last: { type: 'all' } };
}

export function cellStatus(r: number, c: number, fired: Set<string>): CellStatus {
  const id = key(r, c);
  if (!fired.has(id)) return 'open';
  const ship = shipAt.get(id);
  if (ship) return isSunk(ship, fired) ? 'sunk' : 'hit';
  if (lifeAt.has(id)) return 'life';
  return 'miss';
}

export const lifeAtCell = (r: number, c: number) => lifeAt.get(key(r, c));
export const shipAtCell = (r: number, c: number) => shipAt.get(key(r, c));

export function cellLabel(r: number, c: number, fired: Set<string>): string {
  const name = `${COLS[c]}${r + 1}`;
  switch (cellStatus(r, c, fired)) {
    case 'miss':
      return `${name}, miss`;
    case 'hit':
      return `${name}, hit`;
    case 'sunk':
      return `${name}, sunk: ${shipAt.get(key(r, c))!.name}`;
    case 'life':
      return `${name}, found: ${lifeAt.get(key(r, c))!.title}`;
    default:
      return `${name}, fire here`;
  }
}

/** Where a sunk ship sits on the board, in cell units. */
export function shipPlacement(ship: Ship) {
  const rows = ship.cells.map(([r]) => r);
  const cols = ship.cells.map(([, c]) => c);
  const vertical = ship.cells.length > 1 && cols[0] === cols[1];
  return { row: Math.min(...rows), col: Math.min(...cols), length: ship.cells.length, vertical };
}

const STORAGE_KEY = 'codecanvas-sea-battle-v1';

export function loadGame(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return newGame();
    const parsed = JSON.parse(raw) as GameState;
    if (!Array.isArray(parsed.fired) || !parsed.last) return newGame();
    const valid = new Set<string>();
    for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) valid.add(key(r, c));
    return { fired: parsed.fired.filter((f) => valid.has(f)), last: parsed.last };
  } catch {
    return newGame();
  }
}

export function saveGame(state: GameState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // private mode or storage full: the game still works, it just won't remember
  }
}
