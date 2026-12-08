import { type CSSProperties, type KeyboardEvent, useEffect, useRef, useState } from 'react';
import { Github } from 'lucide-react';
import { SHOW_PLACEHOLDERS, atlasGroups, cases, securityPlaceholder, type Case, type CaseId, type Layer } from './atlasData';

const total = String(cases.length).padStart(2, '0');

function useMedia(query: string) {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [query]);
  return matches;
}

/* ---------- System map: layers and flow, laid out from data ---------- */
type Box = { l: Layer; x: number; y: number; w: number; h: number };
const ITEM_H = 22, HEAD = 36, FOOT = 12;
const heightOf = (l: Layer) => HEAD + l.items.length * ITEM_H + FOOT;
const ordered = (layers: Layer[]) => [...layers].sort((a, b) => a.col - b.col || (a.row ?? 0) - (b.row ?? 0));

export function layoutMap(layers: Layer[], vertical: boolean) {
  if (vertical) {
    let y = 8;
    const boxes: Box[] = ordered(layers).map(l => { const h = heightOf(l); const box = { l, x: 26, y, w: 268, h }; y += h + 24; return box; });
    return { boxes, width: 300, height: y - 24 + 8 };
  }
  const colW = 156, gap = 40, pad = 8;
  const cursor: Record<number, number> = {};
  const raw = ordered(layers).map(l => { const h = heightOf(l); const y = cursor[l.col] ?? 0; cursor[l.col] = y + h + 16; return { l, y, h }; });
  const colH = (c: number) => cursor[c] - 16;
  const tallest = Math.max(...Object.keys(cursor).map(c => colH(Number(c))));
  const boxes: Box[] = raw.map(({ l, y, h }) => ({ l, x: pad + l.col * (colW + gap), y: pad + y + (tallest - colH(l.col)) / 2, w: colW, h }));
  const cols = Math.max(...layers.map(l => l.col)) + 1;
  return { boxes, width: pad * 2 + cols * colW + (cols - 1) * gap, height: tallest + pad * 2 };
}

function edgePath(a: Box, b: Box, vertical: boolean) {
  if (vertical) { const ay = a.y + a.h / 2, by = b.y + b.h / 2; return `M${a.x} ${ay} C${a.x - 24} ${ay} ${a.x - 24} ${by} ${a.x} ${by}`; }
  const x1 = a.x + a.w, y1 = a.y + a.h / 2, x2 = b.x, y2 = b.y + b.h / 2, mx = (x1 + x2) / 2;
  return `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
}

function SystemMap({ c, vertical }: { c: Case; vertical: boolean }) {
  const { boxes, width, height } = layoutMap(c.layers, vertical);
  const byId = new Map(boxes.map(b => [b.l.id, b]));
  const mark = `at-arrow-${c.id}-${vertical ? 'v' : 'h'}`;
  const label = `Conceptual technology map for ${c.title}, based on the verified project brief. ` + c.layers.map(l => `${l.label}: ${l.items.join(', ')}`).join('. ') + '.';
  return <svg className={`at-map${vertical ? ' is-vertical' : ''}`} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
    <defs><marker id={mark} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 8 4 0 8z" fill="currentColor" /></marker></defs>
    {c.links.map(([from, to]) => { const a = byId.get(from), b = byId.get(to); return a && b ? <path key={from + to} className="at-edge" d={edgePath(a, b, vertical)} markerEnd={`url(#${mark})`} /> : null; })}
    {boxes.map(({ l, x, y, w, h }) => <g key={l.id} transform={`translate(${x} ${y})`}>
      <rect className="at-node" width={w} height={h} rx="10" />
      <text className="at-node-title" x="12" y="23">{l.label}</text>
      {l.items.map((item, i) => <g key={item}><circle className="at-dot" cx="16" cy={HEAD + 11 + i * ITEM_H} r="2.6" /><text className="at-node-item" x="26" y={HEAD + 15 + i * ITEM_H}>{item}</text></g>)}
    </g>)}
  </svg>;
}

/* ---------- Four visual worlds (decorative) ---------- */
function World({ id }: { id: CaseId }) {
  if (id === 'nivesh') return <div className="w-nivesh">{[38, 62, 46, 78, 56, 90, 70, 100, 84].map((h, i) => <i key={i} style={{ '--h': `${h}%`, '--d': `${i * 0.35}s` } as CSSProperties} />)}</div>;
  if (id === 'serena') return <div className="w-serena">{[0, 1, 2, 3].map(i => <i key={i} style={{ '--i': i } as CSSProperties} />)}</div>;
  if (id === 'waste') return <div className="w-waste">{[0, 1, 2].map(lane => <div key={lane} className="lane">{[0, 1].map(k => <i key={k} className={`item s${(lane + k) % 3}`} style={{ '--d': `${lane * 1.1 + k * 3}s` } as CSSProperties} />)}<b /></div>)}</div>;
  const beat = 'M0 110h110l18-26 22 66 26-120 26 80h90l16-20 18 20h140';
  return <div className="w-ecg"><svg viewBox="0 0 932 200" preserveAspectRatio="none"><path d={beat} /><path d={beat} transform="translate(466 0)" /></svg></div>;
}

/* ---------- One case ---------- */
function Panel({ c, open, onToggle, vertical, active }: { c: Case; open: boolean; onToggle: () => void; vertical: boolean; active: boolean }) {
  const fileId = `at-file-${c.id}`;
  return <article className="at-panel" data-world={c.id} id={`at-panel-${c.id}`} role={active ? 'tabpanel' : undefined} aria-labelledby={active ? `at-tab-${c.id}` : undefined}>
    <div className="at-world" aria-hidden="true"><World id={c.id} /></div>
    <div className="at-stage">
      <div className="at-brief">
        <p className="at-count"><span className="at-num">{c.n}</span> of {total}{c.wip && <strong className="at-wip">WIP · Work in progress</strong>}</p>
        <h3>{c.title}</h3>
        <p className="at-premise">{c.premise}</p>
        <p className="at-summary">{c.summary}</p>
        <dl className="at-scan">
          <div><dt>Problem</dt><dd>{c.scanProblem}</dd></div>
          <div><dt>Built with</dt><dd><ul className="at-chips">{c.stack.slice(0, 6).map(t => <li key={t}>{t}</li>)}</ul></dd></div>
          <div><dt>Domains</dt><dd><ul className="at-chips">{c.domains.slice(0, 4).map(t => <li key={t}>{t}</li>)}</ul></dd></div>
          {c.role && <div><dt>Role</dt><dd>{c.role}</dd></div>}
          {c.proof && <div><dt>Recognition</dt><dd>{c.proof}</dd></div>}
        </dl>
        <div className="at-actions">
          <button type="button" className="at-open" aria-expanded={open} aria-controls={fileId} onClick={onToggle}><span>{open ? 'Close case file' : 'Open case file'}</span><i aria-hidden="true">{open ? '−' : '+'}</i></button>
          <a className="at-source" href={c.repo} target="_blank" rel="noreferrer noopener"><Github aria-hidden="true" /> Source code<span className="at-sr"> for {c.title} on GitHub, opens in a new tab</span></a>
        </div>
      </div>
      <figure className="at-plate">
        <figcaption>Conceptual technology map</figcaption>
        <SystemMap c={c} vertical={vertical} />
      </figure>
    </div>
    {open && <div className="at-file" id={fileId} role="region" aria-label={`${c.title} case file`}>
      <section><h4>Problem and intention</h4><p>{c.problem}</p></section>
      <section><h4>What the system does</h4><ul>{c.does.map(d => <li key={d}>{d}</li>)}</ul></section>
      <section className="wide"><h4>System design</h4><p>{c.how}</p>
        <ol className="at-flow">{c.layers.map(l => { const next = c.links.filter(([f]) => f === l.id).map(([, t]) => c.layers.find(x => x.id === t)?.label).filter(Boolean); return <li key={l.id}><strong>{l.label}</strong>: {l.items.join(', ')}{next.length > 0 && <em> Feeds {next.join(' and ')}.</em>}</li>; })}</ol></section>
      <section><h4>Technology stack</h4><ul className="at-chips">{c.stack.map(t => <li key={t}>{t}</li>)}</ul></section>
      <section><h4>Domains involved</h4><ul className="at-chips">{c.domains.map(t => <li key={t}>{t}</li>)}</ul></section>
      <section><h4>Database and data flow</h4><p>{c.data}</p></section>
      <section><h4>Security considerations</h4>{c.security && <p>{c.security}</p>}{!c.security && <p>Not presented as a security-focused project.</p>}{!c.security && c.securityNeeds && SHOW_PLACEHOLDERS && <p className="at-need">Needs your input: {c.securityNeeds}</p>}</section>
      <section><h4>What makes it technically interesting</h4><p>{c.interesting}</p></section>
      <section className="wide at-file-end"><h4>Source code</h4><a className="at-source" href={c.repo} target="_blank" rel="noreferrer noopener"><Github aria-hidden="true" /> {c.repo.replace('https://', '')}<span className="at-sr"> opens in a new tab</span></a></section>
    </div>}
  </article>;
}

/* ---------- Project Atlas ---------- */
export function ProjectAtlas({ activeId, onSelect }: { activeId: CaseId; onSelect: (id: CaseId) => void }) {
  const [open, setOpen] = useState(false);
  const reel = useMedia('(max-width: 719px)');
  const stacked = useMedia('(max-width: 899px)');
  const mapVertical = useMedia('(max-width: 719px)');
  const trackRef = useRef<HTMLDivElement>(null);
  const quiet = useRef(0);
  const index = Math.max(0, cases.findIndex(c => c.id === activeId));
  const active = cases[index];

  const choose = (i: number, focusTab = false) => {
    const next = cases[(i + cases.length) % cases.length];
    setOpen(false);
    onSelect(next.id);
    if (focusTab) requestAnimationFrame(() => document.getElementById(`at-tab-${next.id}`)?.focus());
  };

  // Keep the swipe reel and the selected case in step.
  useEffect(() => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!reel || !track || !first) return;
    const left = index * (first.offsetWidth + 12);
    if (Math.abs(track.scrollLeft - left) > 4) {
      quiet.current = Date.now() + 700;
      track.scrollTo({ left, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  }, [index, reel]);

  const onTrackScroll = () => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!track || !first || Date.now() < quiet.current) return;
    const i = Math.round(track.scrollLeft / (first.offsetWidth + 12));
    if (i !== index && cases[i]) { setOpen(false); onSelect(cases[i].id); }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const target = event.target as HTMLElement;
    if (target.closest('input, textarea, select')) return;
    const inRail = Boolean(target.closest('.at-rail'));
    if (!inRail) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') { event.preventDefault(); choose(index + 1, true); }
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); choose(index - 1, true); }
    else if (event.key === 'Home') { event.preventDefault(); choose(0, true); }
    else if (event.key === 'End') { event.preventDefault(); choose(cases.length - 1, true); }
  };

  return <section id="work" className="at-section" aria-labelledby="at-title" onKeyDown={onKeyDown} style={{ '--wa': active.accent } as CSSProperties}>
    <header className="at-head">
      <p className="at-kicker">Project atlas</p>
      <h2 id="at-title">Four problems, taken apart.</h2>
      <p>Each project is its own small world. Start with the quick scan, then open the case file for the system, the data and the source.</p>
    </header>
    <div className="at-layout">
      <div className="at-rail" role="tablist" aria-label="Choose a project" aria-orientation={stacked ? 'horizontal' : 'vertical'}>
        {cases.map((c, i) => <button key={c.id} type="button" role="tab" id={`at-tab-${c.id}`} data-world={c.id} aria-selected={c.id === activeId} aria-controls={c.id === activeId ? `at-panel-${c.id}` : undefined} tabIndex={c.id === activeId ? 0 : -1} onClick={() => choose(i)}>
          <span className="at-rail-num">{c.n}</span>
          <span className="at-rail-name"><strong>{stacked ? c.short : c.title}</strong><small>{c.wip ? 'WIP · ' : ''}{c.field}</small></span>
          {c.id === activeId && <span className="at-now">Viewing</span>}
        </button>)}
      </div>
      <div className="at-main">
        <p className="at-status" aria-live="polite">Case {active.n} of {total}: {active.title}{active.wip ? ', work in progress' : ''}</p>
        <div className="at-track" ref={trackRef} onScroll={onTrackScroll}>
          {(reel ? cases : [active]).map(c => <Panel key={c.id} c={c} open={open && c.id === activeId} onToggle={() => setOpen(o => !o)} vertical={mapVertical} active={c.id === activeId} />)}
        </div>
        <p className="at-hint"><span className="at-hint-key">Use the left and right arrow keys to switch cases.</span><span className="at-hint-swipe">Swipe sideways to switch cases.</span></p>
      </div>
    </div>
  </section>;
}

/* ---------- Technology Atlas ---------- */
export function TechnologyAtlas({ onJump }: { onJump: (id: CaseId) => void }) {
  const [openId, setOpenId] = useState('full');
  return <section id="atlas" className="at-section at-tech" aria-labelledby="ta-title">
    <header className="at-head">
      <p className="at-kicker">Technology atlas</p>
      <h2 id="ta-title">Every tool here traces back to something I built.</h2>
      <p>Choose a domain to see its technologies and the projects that prove them.</p>
    </header>
    <div className="ta-grid" role="group" aria-label="Domains and the projects that use them">
      <div className="ta-cols" aria-hidden="true"><span />{cases.map(c => <span key={c.id}>{c.n}<small>{c.short}</small></span>)}</div>
      {atlasGroups.map(g => {
        const used = new Set(g.techs.flatMap(t => t.in));
        const isOpen = openId === g.id;
        return <div key={g.id} className={`ta-row${isOpen ? ' is-open' : ''}`}>
          <button type="button" className="ta-head" aria-expanded={isOpen} aria-controls={`ta-${g.id}`} onClick={() => setOpenId(isOpen ? '' : g.id)}>
            <span className="ta-name"><strong>{g.name}</strong><small>{g.note}</small></span>
            {cases.map(c => <span key={c.id} className={`ta-mark${used.has(c.id) ? ' on' : ''}`} data-world={c.id}>{used.has(c.id) ? c.n : <span aria-hidden="true">–</span>}<span className="at-sr">{used.has(c.id) ? ` used in ${c.title}` : ` not used in ${c.title}`}</span></span>)}
          </button>
          {isOpen && <div className="ta-body" id={`ta-${g.id}`}>
            <ul className="ta-techs">{g.techs.map(t => <li key={t.name}><span>{t.name}</span><span className="ta-in">{t.in.map(id => { const c = cases.find(x => x.id === id)!; return <button key={id} type="button" data-world={id} onClick={() => onJump(id)} aria-label={`${t.name} in ${c.title}: open case`}>{c.n}</button>; })}</span></li>)}</ul>
            {g.extra && <p className="ta-extra">{g.extra}</p>}
            {g.id === 'sec' && SHOW_PLACEHOLDERS && <p className="at-need">Needs your input: {securityPlaceholder}</p>}
          </div>}
        </div>;
      })}
    </div>
  </section>;
}

