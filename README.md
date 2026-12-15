# CodeCanvas

Garima Taneja's personal site: a sea battle board where each ship is a project and a few squares hold bits of life outside tech. There's a plain project list further down for anyone who'd rather not play.

## Run it

```bash
npm install
npm run dev        # local server
npm test           # game logic tests
npm run build      # production build in dist/
```

## Where things live

- `src/content.ts`: every word on the site, plus where each ship and life bit sits on the board. Edit this to update the site.
- `src/game.ts`: the game rules (firing, hits, sinking, saving progress in the browser).
- `src/components/`: the board, the captain's log and the page sections.
- `src/styles.css`: colours, fonts and layout, including the phone layout.
- `public/resume.pdf`: the résumé every "Résumé" link points to. Replace this file to update it.

Built with Vite, React and TypeScript, and deployed on Vercel.
