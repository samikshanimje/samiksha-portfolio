import { useEffect, useRef, useState } from 'react';
import { Github, Linkedin, X } from 'lucide-react';
import { heroArt } from './heroArt';
import { projects, type Project } from './content';
import { profile } from './profileData';

const words = ['Curiosity', 'Clarity', 'Craft', 'Care'];
const tangle = 'M36 150C86 30 150 270 110 120S230 10 205 175 120 292 262 205 392 40 336 170 452 272 484 150';

/** Hero's one orchestrated moment: a tangled line resolves into a clear path. */
function Untangle() {
  const [clear, setClear] = useState(false);
  useEffect(() => { const t = window.setTimeout(() => setClear(true), 900); return () => window.clearTimeout(t); }, []);
  return <figure className="hx-fig" data-clear={clear}>
    <svg viewBox="0 0 520 300" role="img" aria-label="A tangled line that resolves into one clear path through four ideas: curiosity, clarity, craft and care.">
      <path className="hx-tangle" pathLength="1" d={tangle} />
      <path className="hx-clean" pathLength="1" d="M36 150H484" />
      {words.map((w, i) => <g key={w} className="hx-node" style={{ transitionDelay: `${0.5 + i * 0.14}s` }} transform={`translate(${36 + i * (448 / 3)} 150)`}>
        <circle r="9" /><text y={i % 2 ? 40 : -26} textAnchor={i === 0 ? 'start' : i === 3 ? 'end' : 'middle'} x={i === 0 ? -9 : i === 3 ? 9 : 0}>{w}</text>
      </g>)}
    </svg>
    <button type="button" className="hx-toggle" aria-pressed={clear} onClick={() => setClear(c => !c)}>{clear ? 'Tangle it again' : 'Make it clear'}</button>
  </figure>;
}

export function Hero({ onExplore, onRecruiters, onCase }: { onExplore: () => void; onRecruiters: () => void; onCase: (id: Project['id']) => void }) {
  return <section id="top" className="hx" aria-labelledby="hx-title">
    <img className="hero-art" src={heroArt} alt="" aria-hidden="true" />
    <div className="hx-grid">
      <div className="hx-copy">
        <p className="hx-eyebrow">Curious builder · {profile.location}</p>
        <p className="hx-hello">Hello, I’m</p>
        <h1 id="hx-title">Samiksha<span>.</span></h1>
        <p className="hx-intro">I turn curiosity into clear, intelligent things people can actually use.</p>
        <div className="hx-actions">
          <button type="button" className="button contrast" onClick={onExplore}>Explore my work</button>
          <button type="button" className="button subdued" onClick={onRecruiters}>Recruiter brief</button>
        </div>
      </div>
      <Untangle />
    </div>
    <nav className="hx-cases" aria-label="Jump to a project">
      <p>Start with the work</p>
      <ol>{projects.map((p, i) => <li key={p.id}><button type="button" onClick={() => onCase(p.id)}><span>{String(i + 1).padStart(2, '0')}</span><strong>{p.title}</strong><small>{p.id === 'ecg' ? 'WIP · ' : ''}{p.eyebrow}</small></button></li>)}</ol>
    </nav>
  </section>;
}

export function About({ onCase }: { onCase: (id: Project['id']) => void }) {
  return <section id="about" className="ab" aria-labelledby="ab-title">
    <div className="ab-copy">
      <p className="at-kicker">About</p>
      <h2 id="ab-title">I like the moment a messy idea becomes clear.</h2>
      <p className="ab-lead">I’m a curious builder who enjoys unpacking complicated ideas, finding the human need inside them, and turning that into something clear, useful and considered.</p>
      <dl className="ab-facts">
        <div><dt>Studying</dt><dd>{profile.degree}, {profile.college}. Graduating {profile.graduating}, CGPA {profile.cgpa}.</dd></div>
        <div><dt>Focus</dt><dd>{profile.focus.join(', ')}</dd></div>
        <div><dt>Based in</dt><dd>{profile.location}</dd></div>
      </dl>
    </div>
    <div className="ab-proof">
      <h3>Where this shows up</h3>
      <ul>{projects.map((p, i) => <li key={p.id}><button type="button" onClick={() => onCase(p.id)}><span>{String(i + 1).padStart(2, '0')}</span><strong>{p.title}</strong><em>{p.eyebrow}</em></button></li>)}</ul>
    </div>
  </section>;
}

export function RecruiterDialog({ open, onClose, onProject, onContact }: { open: boolean; onClose: () => void; onProject: (project: Project) => void; onContact: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const d = ref.current; if (!d) return; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); }, [open]);
  return <dialog className="rd" ref={ref} onClose={onClose} onClick={e => { if (e.target === ref.current) onClose(); }} aria-labelledby="rd-title">
    <div className="rd-top"><p className="at-kicker">Recruiter brief</p><button type="button" className="dialog-close" onClick={onClose} aria-label="Close recruiter brief"><X /></button></div>
    <h2 id="rd-title">{profile.name}</h2>
    <p className="rd-line">A curious builder who turns messy, people-sized problems into considered systems across full-stack, AI / ML and data.</p>
    <dl className="rd-facts">
      <div><dt>Education</dt><dd>{profile.degree}<br />{profile.college}<br />{profile.graduating} · CGPA {profile.cgpa}</dd></div>
      <div><dt>Experience</dt><dd>{profile.experience.map(e => <span key={e.org}>{e.role}, {e.org}</span>)}</dd></div>
      {profile.community.length > 0 && <div><dt>Community</dt><dd>{profile.community.map(e => <span key={e.org}>{e.role}, {e.org}</span>)}</dd></div>}
      <div><dt>Focus</dt><dd>{profile.focus.map(f => <span key={f}>{f}</span>)}</dd></div>
    </dl>
    <h3>Work to review</h3>
    <ol className="rd-work">{projects.map((p, i) => <li key={p.id}>
      <span className="rd-n">{String(i + 1).padStart(2, '0')}</span>
      <div><strong>{p.title}{p.id === 'ecg' && <b className="rd-wip">WIP</b>}</strong><small>{p.eyebrow} {p.category}.</small></div>
      <div className="rd-links"><button type="button" onClick={() => onProject(p)}>Open case</button><a href={p.repo} target="_blank" rel="noreferrer noopener">Source<span className="at-sr"> for {p.title}, opens in a new tab</span></a></div>
    </li>)}</ol>
    <div className="rd-foot">
      <a className="button subdued" href={profile.linkedin} target="_blank" rel="noreferrer noopener"><Linkedin /> LinkedIn</a>
      <a className="button subdued" href={profile.github} target="_blank" rel="noreferrer noopener"><Github /> GitHub</a>
      <button type="button" className="button contrast" onClick={onContact}>Start a conversation</button>
    </div>
  </dialog>;
}

