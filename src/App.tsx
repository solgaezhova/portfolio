import { useEffect, useState } from 'react';
import { About, Philosophy } from './components/About';
import { Articles } from './components/Articles';
import { Contact } from './components/Contact';
import { Hero } from './components/Hero';
import { Nav } from './components/Nav';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Stats } from './components/Stats';
import { Testimonials } from './components/Testimonials';
import { useTheme } from './hooks/useTheme';
import { useViewportWidth, WIDE_MIN } from './hooks/useViewportWidth';

export default function App() {
  const vw = useViewportWidth();
  const wide = vw >= WIDE_MIN;
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggle: toggleTheme } = useTheme();

  // The mobile menu closes itself when the window grows to desktop width.
  useEffect(() => {
    if (wide) setMenuOpen(false);
  }, [wide]);

  return (
    <div className="page">
      <Nav wide={wide} menuOpen={menuOpen} onToggleMenu={() => setMenuOpen(o => !o)} onCloseMenu={() => setMenuOpen(false)} theme={theme} onToggleTheme={toggleTheme} />
      <Hero wide={wide} theme={theme} onToggleTheme={toggleTheme} />
      <Stats vw={vw} wide={wide} />
      <About wide={wide} />
      <Philosophy />
      <Projects narrow={!wide} theme={theme} />
      <Skills wide={wide} />
      <Articles vw={vw} />
      <Testimonials />
      <Contact />
    </div>
  );
}
