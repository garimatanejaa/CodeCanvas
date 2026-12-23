# CodeCanvas

Garima Taneja's personal site, laid out like a terminal workspace: a sidebar of sections, a main pane that prints each one, and a prompt you can type into (`help`, `ls`, `cd projects`, `open keel`, `resume`).

## Run it

```bash
npm install
npm run dev        # local server
npm test           # command and render tests
npm run build      # production build in dist/
```

## Where things live

- `src/content.ts`: every word and fact on the site. Edit this to update it.
- `src/sections.ts`: the sidebar sections and their order.
- `src/commands.ts`: what the prompt understands.
- `src/components/`: the section views, the prompt and the icons.
- `src/styles.css`: colours, fonts and layout, including the phone layout.
- `public/resume.pdf`: the résumé every "Résumé" link points to. Replace this file to update it.

Built with Vite, React and TypeScript, and deployed on Vercel.
