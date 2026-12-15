import { ShoreLeave } from './components/Fidgets';
import { Game } from './components/Game';
import { About, Footer, Header, Hero, Journey, ProjectList, Research, Treasure } from './components/Sections';

export function App() {
  return (
    <>
      <a className="skip" href="#list">
        Skip the game, show the project list
      </a>
      <Header />
      <main>
        <Hero />
        <div className="wrap">
          <Game />
        </div>
        <About />
        <Journey />
        <Treasure />
        <Research />
        <ProjectList />
        <ShoreLeave />
      </main>
      <Footer />
    </>
  );
}
