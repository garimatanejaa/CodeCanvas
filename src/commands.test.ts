import { describe, expect, it } from 'vitest';
import { runCommand } from './commands';
import { sectionFromHash } from './sections';

describe('runCommand', () => {
  it('moves between sections', () => {
    expect(runCommand('cd projects')).toEqual({ kind: 'go', section: 'projects' });
    expect(runCommand('cd ~/papers')).toEqual({ kind: 'go', section: 'research' });
    expect(runCommand('experience')).toEqual({ kind: 'go', section: 'experience' });
    expect(runCommand('cd')).toEqual({ kind: 'go', section: 'whoami' });
  });
  it('opens projects and the résumé', () => {
    expect(runCommand('open keel')).toMatchObject({ kind: 'open', url: 'https://github.com/garimatanejaa/keel' });
    expect(runCommand('open Namma Anna')).toMatchObject({ kind: 'open', label: 'Namma Anna' });
    expect(runCommand('resume')).toMatchObject({ kind: 'open', url: '/resume.pdf' });
  });
  it('prints help, clears and handles unknown commands', () => {
    expect(runCommand('help').kind).toBe('print');
    expect(runCommand('clear')).toEqual({ kind: 'clear' });
    expect(runCommand('   ')).toEqual({ kind: 'none' });
    const r = runCommand('rm -rf /');
    expect(r.kind).toBe('print');
  });
});

describe('sectionFromHash', () => {
  it('falls back to whoami', () => {
    expect(sectionFromHash('#projects')).toBe('projects');
    expect(sectionFromHash('#nope')).toBe('whoami');
    expect(sectionFromHash('')).toBe('whoami');
  });
});
