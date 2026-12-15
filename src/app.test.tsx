import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { App } from './App';

describe('App', () => {
  it('renders the board, the sea switch and shore leave', () => {
    const html = renderToString(<App />);
    expect(html).toContain('Pick a square, find my work.');
    expect(html).toContain('aria-label="Poke the ship"');
    expect(html).toContain('aria-label="Sea mood"');
    expect(html).toContain('Before you go, fidget a little');
    expect(html.match(/class="bubble"/g)?.length).toBe(42);
    expect(html.match(/class="msg-bottle"/g)?.length).toBe(3);
  });
});
