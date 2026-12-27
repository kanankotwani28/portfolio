import { useEffect, useState } from 'react';
import { featured, journey, links, more, type Figure } from './data/content';

const THEME_KEY = 'kanan_portfolio_theme';
const repoUrl = (repo: string) => `https://github.com/kanankotwani28/${repo}`;

// Storage can throw when the browser blocks it.
function initialDark() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) return saved === 'dark';
  } catch { /* fall back to the system setting */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function Chart({ figure }: { figure: Figure }) {
  return (
    <figure>
      <figcaption>{figure.caption}</figcaption>
      {figure.rows.map((row) => (
        <div className="row" key={row.label}>
          <span>{row.label}</span>
          <strong>{row.shown}</strong>
          <div className="track" aria-hidden="true">
            <div style={{ width: `${(row.value / figure.max) * 100}%` }} />
          </div>
        </div>
      ))}
    </figure>
  );
}

export default function App() {
  const [dark, setDark] = useState(initialDark);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  const toggle = () => {
    setDark(!dark);
    try {
      localStorage.setItem(THEME_KEY, dark ? 'light' : 'dark');
    } catch { /* the choice just is not remembered */ }
  };

  return (
    <div className="page">
      <a className="skip" href="#work">Skip to work</a>
      <header>
        <nav aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#journey">Journey</a>
          <a href="#contact">Contact</a>
          <button type="button" onClick={toggle}>{dark ? 'Light mode' : 'Dark mode'}</button>
        </nav>
      </header>

      <main>
        <section className="intro">
          <h1>Kanan Kotwani</h1>
          <p>I build systems around language models and machine learning, then measure whether they work, including when the answer is no.</p>
          <p className="sub">AI and ML undergraduate at BIT Mesra. Interested in LLMs, retrieval and deep learning.</p>
        </section>

        <section id="work">
          <h2>Featured work</h2>
          {featured.map((p) => (
            <article key={p.repo}>
              <div>
                <h3><a href={repoUrl(p.repo)}>{p.title}</a></h3>
                <p>{p.problem} {p.built}</p>
                <p className="result">{p.result}</p>
                <p className="status">{p.status}</p>
              </div>
              {p.figure && <Chart figure={p.figure} />}
            </article>
          ))}
        </section>

        <section>
          <h2>More projects</h2>
          <ul className="list">
            {more.map((p) => (
              <li key={p.repo}>
                <h3><a href={repoUrl(p.repo)}>{p.title}</a></h3>
                <p>{p.about} {p.live && <a href={p.live}>Live demo</a>}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="journey">
          <h2>Journey</h2>
          <ol className="list">
            {journey.map((e) => (
              <li key={e.title}>
                <div>
                  <h3>{e.title}</h3>
                  <p className="status">{e.period}</p>
                </div>
                <p>{e.detail}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer id="contact">
        <h2>Contact</h2>
        <p>Open to collaborating on LLM, retrieval and NLP projects.</p>
        <ul>
          {links.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
        </ul>
      </footer>
    </div>
  );
}
