import { useLayoutEffect, useRef, useState } from 'react';
import { ARTICLES } from '../data/content';
import { navHeight } from '../utils/scroll';
import './Articles.css';

/** Turns **bold** marks into <b>. */
const rich = (text: string) =>
  text.split(/(\*\*[^*]+\*\*)/).map((part, k) =>
    part.startsWith('**') && part.endsWith('**') ? <b key={k}>{part.slice(2, -2)}</b> : part);

const NUMBERED = /^\d+\.\s+/;
const BULLET = /^•\s+/;

/** Paragraphs, with runs of "1. …" or "• …" lines grouped into real lists. */
function Body({ body }: { body: string[] }) {
  const out: JSX.Element[] = [];
  for (let j = 0; j < body.length; ) {
    const re = NUMBERED.test(body[j]) ? NUMBERED : BULLET.test(body[j]) ? BULLET : null;
    if (!re) { out.push(<p key={j}>{rich(body[j])}</p>); j++; continue; }
    const start = j;
    const items: string[] = [];
    while (j < body.length && re.test(body[j])) items.push(body[j++].replace(re, ''));
    const lis = items.map((t, k) => <li key={k}>{rich(t)}</li>);
    out.push(re === NUMBERED ? <ol key={start}>{lis}</ol> : <ul key={start}>{lis}</ul>);
  }
  return <>{out}</>;
}

/** Articles shown before "View all": the Practical Healthcare UX Insights series. */
const SHOWN = 3;

const readTime = (body: string[]) => Math.max(1, Math.round(body.join(' ').replace(/\*\*/g, '').split(/\s+/).length / 200)) + ' MIN READ';

export function Articles({ vw }: { vw: number }) {
  const [openArt, setOpenArt] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  // Runs after the DOM updates, before paint, to keep the reader's place.
  const pendingScroll = useRef<(() => void) | null>(null);

  useLayoutEffect(() => {
    const fn = pendingScroll.current;
    pendingScroll.current = null;
    fn?.();
  });

  const toggle = (i: number) => {
    const top0 = document.getElementById('article-' + i)?.getBoundingClientRect().top ?? 0;
    const closing = openArt === i;
    setOpenArt(closing ? null : i);
    pendingScroll.current = () => {
      const el = document.getElementById('article-' + i);
      if (!el) return;
      const navH = navHeight();
      const r = el.getBoundingClientRect();
      // Collapsing a long article on a phone: jump back to its card instead of landing further down the page.
      if (closing && (r.top < navH || r.top > window.innerHeight)) window.scrollTo({ top: r.top + window.scrollY - navH - 16 });
      // Opening: keep this card where it was, in case another article above it just closed.
      else if (!closing && Math.abs(r.top - top0) > 1) window.scrollBy(0, r.top - top0);
    };
  };

  const toggleAll = () => {
    if (showAll && openArt !== null && openArt >= SHOWN) setOpenArt(null);
    setShowAll(!showAll);
  };

  return (
    <section id="articles" className="articles">
      <div className="container articles-inner">
        <div className="articles-intro" style={{ position: vw >= 860 ? 'sticky' : 'static' }}>
          <span className="eyebrow">05 — ARTICLES</span>
          <h2 className="articles-title" tabIndex={-1}>Thoughts on engineering &amp; design</h2>
          <p className="articles-lede">
            Posts originally published on LinkedIn - practical healthcare UX insights, perspectives on frontend engineering
            and product thinking, and working at the intersection of design and code.
          </p>
          <button onClick={toggleAll} aria-expanded={showAll} className="btn btn-outline articles-all">
            {showAll ? 'Show fewer articles ↑' : `View all articles (${ARTICLES.length}) →`}
          </button>
        </div>
        <div className="articles-list">
          {ARTICLES.slice(0, showAll ? ARTICLES.length : SHOWN).map((a, i) => {
            const open = openArt === i;
            return (
              <article key={a.title} id={'article-' + i} className={open ? 'article is-open' : 'article'}>
                <div className="article-meta">
                  <span>LINKEDIN · {String(i + 1).padStart(2, '0')}</span>
                  <span>{readTime(a.body)}</span>
                </div>
                {a.series && <span className="article-series">{a.series}</span>}
                <h3 className="article-title">{a.title}</h3>
                {open ? (
                  <div className="article-body">
                    <Body body={a.body} />
                  </div>
                ) : (
                  <p className="article-preview">{a.preview}</p>
                )}
                <div className="article-foot">
                  {open && (
                    <div className="article-tags">
                      {a.tags.map(t => <span key={t}>{t}</span>)}
                    </div>
                  )}
                  <button onClick={() => toggle(i)} aria-expanded={open} className="article-toggle">
                    {open ? 'Collapse −' : 'Read more +'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
