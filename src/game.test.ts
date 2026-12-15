import { describe, expect, it } from 'vitest';
import { lifeBits, ships } from './content';
import { cellStatus, fire, key, newGame, shipPlacement, showAll, SIZE } from './game';

describe('board layout', () => {
  it('keeps every ship and life bit on the board without overlaps', () => {
    const seen = new Set<string>();
    const cells = [...ships.flatMap((s) => s.cells), ...lifeBits.map((b) => [b.r, b.c] as [number, number])];
    for (const [r, c] of cells) {
      expect(r).toBeGreaterThanOrEqual(0);
      expect(c).toBeGreaterThanOrEqual(0);
      expect(r).toBeLessThan(SIZE);
      expect(c).toBeLessThan(SIZE);
      expect(seen.has(key(r, c))).toBe(false);
      seen.add(key(r, c));
    }
  });

  it('places every ship in one straight, unbroken line', () => {
    for (const s of ships) {
      const p = shipPlacement(s);
      s.cells.forEach(([r, c], i) => {
        expect([r, c]).toEqual(p.vertical ? [p.row + i, p.col] : [p.row, p.col + i]);
      });
    }
  });
});

describe('firing', () => {
  it('reports a miss on open water', () => {
    const s = fire(newGame(), 0, 0);
    expect(s.last).toEqual({ type: 'miss', n: 1 });
    expect(cellStatus(0, 0, new Set(s.fired))).toBe('miss');
  });

  it('does not count the same square twice', () => {
    const s = fire(fire(newGame(), 0, 0), 0, 0);
    expect(s.fired).toHaveLength(1);
    expect(s.last.type).toBe('again');
  });

  it('hits, then sinks a ship', () => {
    let s = fire(newGame(), 3, 1);
    expect(s.last.type).toBe('hit');
    s = fire(s, 4, 1);
    expect(s.last).toEqual({ type: 'sunk', id: 'quell' });
    expect(cellStatus(3, 1, new Set(s.fired))).toBe('sunk');
  });

  it('finds a life bit', () => {
    const s = fire(newGame(), 6, 6);
    expect(s.last).toEqual({ type: 'life', id: 'travel' });
  });

  it('declares a win on the last ship', () => {
    let s = newGame();
    const cells = ships.flatMap((sh) => sh.cells);
    for (const [r, c] of cells) s = fire(s, r, c);
    expect(s.last.type).toBe('win');
  });

  it('reveals everything with show all', () => {
    const s = showAll(fire(newGame(), 0, 0));
    expect(s.fired).toHaveLength(1 + ships.reduce((n, sh) => n + sh.cells.length, 0) + lifeBits.length);
    expect(s.last.type).toBe('all');
  });
});
