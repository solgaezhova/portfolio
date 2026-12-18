import type { Theme } from '../hooks/useTheme';
import { ThemeToggle } from './ThemeToggle';
import './Nav.css';

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#articles', label: 'Articles' },
];

interface Props {
  wide: boolean;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  onOpenArticles: () => void;
  theme: Theme;
  onToggleTheme: () => void;
}

const isArticles = (href: string) => href === '#articles';

export function Nav({ wide, menuOpen, onToggleMenu, onCloseMenu, onOpenArticles, theme, onToggleTheme }: Props) {
  return (
    <nav className="nav">
      <div className="nav-bar">
        <a href="#top" className="nav-brand">
          <span className="nav-logo">OE</span>
          Olya Ezhova
        </a>
        <div className="nav-actions">
        {wide ? (
          <div className="nav-links">
            {LINKS.map(l => (
              <a
                key={l.href}
                href={l.href}
                onClick={e => {
                  onCloseMenu();
                  if (isArticles(l.href)) { e.preventDefault(); onOpenArticles(); }
                }}
                className="nav-link"
              >
                {l.label}
              </a>
            ))}
            <a href="/Olya_Ezhova_CV.pdf" target="_blank" rel="noopener noreferrer" className="nav-link">Résumé</a>
            <a href="#contact" className="nav-contact">Contact</a>
          </div>
        ) : (
          <button onClick={onToggleMenu} aria-label="Menu" aria-expanded={menuOpen} className="nav-menu-btn">
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        )}
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
      {!wide && menuOpen && (
        <div className="nav-drawer">
          {LINKS.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={e => {
                onCloseMenu();
                if (isArticles(l.href)) { e.preventDefault(); onOpenArticles(); }
              }}
              className="nav-drawer-link"
            >
              {l.label}
            </a>
          ))}
          <a href="/Olya_Ezhova_CV.pdf" target="_blank" rel="noopener noreferrer" onClick={onCloseMenu} className="nav-drawer-link">
            Résumé (PDF)
          </a>
          <a href="#contact" onClick={onCloseMenu} className="nav-drawer-contact">Contact</a>
        </div>
      )}
    </nav>
  );
}
