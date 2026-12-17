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
import { navHeight } from './utils/scroll';

export default function App() {
  const vw = useViewportWidth();
  const wide = vw >= WIDE_MIN;
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggle: toggleTheme } = useTheme();
  // Articles stay hidden until someone picks Articles in the top navigation.
  const [showArticles, setShowArticles] = useState(() => window.location.hash === '#articles');
  const [articlesRequest, setArticlesRequest] = useState(() => (window.location.hash === '#articles' ? 1 : 0));
  const openArticles = () => {
    setShowArticles(true);
    setArticlesRequest(n => n + 1);
    history.replaceState(null, '', '#articles');
  };

  useEffect(() => {
    if (!articlesRequest) return;
    const go = (behavior: ScrollBehavior) => {
      const el = document.getElementById('articles');
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navHeight(), behavior });
      return el;
    };
    requestAnimationFrame(() => go('smooth')?.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true }));
    // Images above can still be loading and push the section down: settle on it once more.
    const t = window.setTimeout(() => go('instant'), 1300);
    return () => window.clearTimeout(t);
  }, [articlesRequest]);

  // Arriving from another page with a #section link: scroll there once the page has rendered.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navHeight(), behavior: 'instant' });
    });
  }, []);

  // The mobile menu closes itself when the window grows to desktop width.
  useEffect(() => {
    if (wide) setMenuOpen(false);
  }, [wide]);

  return (
    <div className="page">
      <Nav wide={wide} menuOpen={menuOpen} onToggleMenu={() => setMenuOpen(o => !o)} onCloseMenu={() => setMenuOpen(false)} onOpenArticles={openArticles} theme={theme} onToggleTheme={toggleTheme} />
      <main>
      <Hero wide={wide} theme={theme} onToggleTheme={toggleTheme} />
      <Stats vw={vw} wide={wide} />
      <Projects narrow={!wide} theme={theme} />
      <About wide={wide} />
      <Philosophy />
      <Skills wide={wide} />
      <Testimonials />
      {showArticles && <Articles vw={vw} />}
      <Contact />
      </main>
    </div>
  );
}
