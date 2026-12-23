import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { App } from './App';
import { sections } from './sections';

describe('App', () => {
  it('renders the sidebar, the main pane and the side panes', () => {
    const html = renderToString(<App />);
    for (const s of sections) expect(html).toContain(`href="#${s.id}"`);
    expect(html).toContain('garima taneja');
    expect(html).toContain('activity.log');
    expect(html).toContain('href="/resume.pdf"');
    expect(html).not.toMatch(/sea battle|bubble/i);
  });
});
