import { useCallback, useState } from "react";
import { Ambient, Cursor, Nav, Preloader, ScrollProgress } from "./components/Chrome";
import Hero from "./components/Hero";
import { About, Craft, Journal, Marquee, Projects } from "./components/Sections";
import { Contact, DesignSystem } from "./components/Finale";

export default function App() {
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);

  return (
    <div className="relative min-h-screen font-sans">
      {!ready && <Preloader onDone={done} />}
      <Ambient />
      <Cursor />
      <ScrollProgress />
      <Nav ready={ready} />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Projects />
        <Craft />
        <Journal />
        <DesignSystem />
        <Contact />
      </main>
    </div>
  );
}
