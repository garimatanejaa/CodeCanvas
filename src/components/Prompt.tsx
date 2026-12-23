import { useState } from 'react';
import { runCommand } from '../commands';
import type { SectionId } from '../sections';

interface Props {
  path: string;
  onGo: (s: SectionId) => void;
}

export function Prompt({ path, onGo }: Props) {
  const [value, setValue] = useState('');
  const [out, setOut] = useState<string[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [h, setH] = useState(-1);

  const submit = () => {
    const input = value;
    setValue('');
    setH(-1);
    if (input.trim()) setHistory((x) => [input, ...x].slice(0, 30));
    const r = runCommand(input);
    if (r.kind === 'go') {
      setOut([]);
      onGo(r.section);
    } else if (r.kind === 'open') {
      setOut([`opening ${r.label}…`]);
      window.open(r.url, '_blank', 'noopener');
    } else if (r.kind === 'print') {
      setOut([`❯ ${input}`, ...r.lines]);
    } else if (r.kind === 'clear') {
      setOut([]);
    }
  };

  return (
    <div className="prompt">
      {out.length > 0 && (
        <pre className="prompt-out" aria-live="polite">
          {out.join('\n')}
        </pre>
      )}
      <form
        className="prompt-line"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <label htmlFor="cmd" className="prompt-label">
          <span className="ok">garima</span>
          <span className="dim">@codecanvas</span> <span className="path">{path}</span>{' '}
          <span className="prompt-sym">❯</span>
        </label>
        <input
          id="cmd"
          className="prompt-input"
          value={value}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="type help"
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowUp' && history.length) {
              e.preventDefault();
              const n = Math.min(h + 1, history.length - 1);
              setH(n);
              setValue(history[n]);
            } else if (e.key === 'ArrowDown' && h >= 0) {
              e.preventDefault();
              const n = h - 1;
              setH(n);
              setValue(n >= 0 ? history[n] : '');
            }
          }}
        />
      </form>
    </div>
  );
}
