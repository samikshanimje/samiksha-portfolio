import { type CSSProperties, type FormEvent, type KeyboardEvent, useEffect, useRef, useState } from 'react';
import { BadgeCheck, BriefcaseBusiness, CircleDot, Github, GraduationCap, Layers3, Linkedin, MapPin, Menu, Moon, Send, Sparkles, Sun, X } from 'lucide-react';
import { createRoot } from 'react-dom/client';
import { approach, projects, skills, type Project } from './content';
import { heroArt } from './heroArt';
import './styles.css';

const API_URL = (import.meta as ImportMeta & { env?: { VITE_API_URL?: string } }).env?.VITE_API_URL || 'http://localhost:8787';

function ProjectGlyph({ project }: { project: Project }) {
  if (project.visual === 'ecg') return <div className="glyph ecg-glyph" aria-hidden="true"><svg viewBox="0 0 300 160"><path d="M0 88h48l16-36 24 77 28-98 25 57h45l15-24 18 24h81" /></svg><span>ECG SIGNAL</span></div>;
  if (project.visual === 'waste') return <div className="glyph waste-glyph" aria-hidden="true"><i /><i /><i /><b>↺</b></div>;
  if (project.visual === 'serena') return <div className="glyph serena-glyph" aria-hidden="true"><span /><span /><span /><b>◌</b></div>;
  return <div className="glyph portfolio-glyph" aria-hidden="true"><span>×</span><span>+</span><span>÷</span><b>360</b></div>;
}

function ProjectArchive({ activeProject, onSelect }: { activeProject: Project; onSelect: (project: Project) => void }) {
  const [caseFileOpen, setCaseFileOpen] = useState(false);
  const activeIndex = projects.findIndex(project => project.id === activeProject.id);
  const activeNumber = String(activeIndex + 1).padStart(2, '0');
  const chooseProject = (project: Project) => { setCaseFileOpen(false); onSelect(project); };
  const cycleProject = (direction: 1 | -1) => chooseProject(projects[(activeIndex + direction + projects.length) % projects.length]);
  const handleTabKeys = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (!['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const last = projects.length - 1;
    const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? last : event.key === 'ArrowDown' || event.key === 'ArrowRight' ? (index + 1) % projects.length : (index - 1 + projects.length) % projects.length;
    const next = projects[nextIndex];
    chooseProject(next);
    requestAnimationFrame(() => document.getElementById(`project-tab-${next.id}`)?.focus());
  };

  return <section id="work" className="project-archive section" style={{ '--project-accent': activeProject.accent } as CSSProperties}>
    <div className="archive-heading"><div><p className="section-label">04 SELECTED BUILDS · PROJECT ARCHIVE</p><h2>Things I’ve made<br />make more sense <em>up close.</em></h2></div><p>Four different problems, four different systems. Open any case to see the thinking, the build, and the verified source behind it.</p></div>
    <div className="archive-meta"><span>OPEN ARCHIVE</span><p aria-live="polite">Case {activeNumber} of {String(projects.length).padStart(2, '0')} · {activeProject.title}</p><small>Use left and right keys to explore</small></div>
    <article className={`case-stage ${activeProject.id} ${caseFileOpen ? 'file-open' : ''}`} role="tabpanel" id={`project-panel-${activeProject.id}`} aria-labelledby={`project-tab-${activeProject.id}`}>
      <div className="case-art" aria-hidden="true"><div className="case-grid" /><div className="case-orbit orbit-one" /><div className="case-orbit orbit-two" /><div className="case-marker marker-one" /><div className="case-marker marker-two" /><div className="case-marker marker-three" /><ProjectGlyph project={activeProject} /><p>CASE {activeNumber} · SYSTEM MAP</p></div>
      <div className="case-brief"><p className="case-number">{activeNumber} <span>/ {String(projects.length).padStart(2, '0')}</span></p><p className="project-kicker">{activeProject.category}</p><h3>{activeProject.title}</h3><p className="case-eyebrow">{activeProject.eyebrow}</p><p className="case-description">{activeProject.description}</p><div className="case-scan"><div><span>FIELD</span><strong>{activeProject.category}</strong></div><div><span>BUILT WITH</span><strong>{activeProject.stack.slice(0, 2).join(' + ')}</strong></div></div><button className="case-toggle" type="button" onClick={() => setCaseFileOpen(!caseFileOpen)} aria-expanded={caseFileOpen}>{caseFileOpen ? 'Close case file' : 'Open case file'}<span aria-hidden="true">{caseFileOpen ? '−' : '+'}</span></button></div>
      {caseFileOpen && <div className="case-file"><div className="case-file-heading"><p className="section-label">CASE FILE · VERIFIED DETAILS</p><p>Built as a real exploration, not a glossy claim.</p></div><dl className="case-ledger"><div><dt>THE SYSTEM</dt><dd>{activeProject.story}</dd></div><div><dt>BUILD MATERIALS</dt><dd><div className="archive-stack" aria-label={`${activeProject.title} technology stack`}>{activeProject.stack.map(technology => <span key={technology}>{technology}</span>)}</div></dd></div>{activeProject.fact && <div className="case-proof"><dt>PROJECT NOTE</dt><dd><BadgeCheck /> {activeProject.fact}</dd></div>}</dl><div className="case-file-actions"><a className="button contrast" href={activeProject.repo} target="_blank" rel="noreferrer"><Github /> Explore the source</a><button className="button subdued" type="button" onClick={() => cycleProject(1)}>Next case</button></div></div>}
    </article>
    <div className="case-reel" role="tablist" aria-label="Open a project case file">{projects.map((project, index) => <button className={project.id === activeProject.id ? 'active' : ''} key={project.id} type="button" role="tab" id={`project-tab-${project.id}`} aria-selected={project.id === activeProject.id} aria-controls={`project-panel-${activeProject.id}`} tabIndex={project.id === activeProject.id ? 0 : -1} onClick={() => chooseProject(project)} onKeyDown={event => handleTabKeys(event, index)}><span className="reel-index">{String(index + 1).padStart(2, '0')}</span><span className="reel-copy"><small>{project.category}</small><strong>{project.title}</strong></span><span className="reel-pulse" aria-hidden="true" /></button>)}</div>
    <div className="archive-footer"><p><span aria-hidden="true">✦</span> Each project has a different visual language because each one asks a different question.</p><button className="text-button" type="button" onClick={() => cycleProject(1)}>Show me another case</button></div>
  </section>;
}

function RecruiterDialog({ open, onClose, onProject }: { open: boolean; onClose: () => void; onProject: (project: Project) => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => { const dialog = dialogRef.current; if (!dialog) return; if (open && !dialog.open) dialog.showModal(); if (!open && dialog.open) dialog.close(); }, [open]);
  return <dialog className="recruiter-dialog" ref={dialogRef} onClose={onClose} aria-labelledby="recruiter-title">
    <div className="recruiter-dialog-top"><p className="section-label">QUICK PROFILE</p><button type="button" className="dialog-close" onClick={onClose} aria-label="Close recruiter snapshot"><X /></button></div>
    <div className="recruiter-intro"><div className="recruiter-mark">SAMIKSHA</div><div><h2 id="recruiter-title">Samiksha Nimje</h2><p>A curious builder who turns messy, people-sized problems into considered systems—across full-stack, AI / ML and data.</p></div></div>
    <div className="recruiter-facts"><article><GraduationCap /><b>Education</b><p>B.Tech, Computer Science &amp; Design<br />YCCE · 2027 · CGPA 8.62</p></article><article><BriefcaseBusiness /><b>Experience</b><p>Data Analyst Intern<br />Alexler Infotech<br /><br />Java Programming Intern<br />VaultofCodes</p></article><article><MapPin /><b>Based in</b><p>Nagpur, India<br />Interested in thoughtful engineering opportunities.</p></article></div>
    <div className="recruiter-evidence"><div><p className="project-kicker">WORK TO REVIEW</p><h3>Evidence, not just a summary.</h3></div><div className="recruiter-projects">{projects.map(project => <button type="button" key={project.id} onClick={() => onProject(project)}><span>{project.category}</span><strong>{project.title}</strong></button>)}</div></div>
    <div className="recruiter-footer"><a href="https://www.linkedin.com/in/samiksha-nimje/" target="_blank" rel="noreferrer" className="button subdued"><Linkedin /> LinkedIn</a><button type="button" className="button contrast" onClick={() => { onClose(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>Start a conversation</button></div>
  </dialog>;
}

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [menu, setMenu] = useState(false);
  const [recruiterOpen, setRecruiterOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<Project['id']>('nivesh');
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [status, setStatus] = useState('');
  const activeProject = projects.find(project => project.id === selectedProjectId) ?? projects[0];
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  const scroll = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenu(false); };
  const focusProject = (project: Project) => { setSelectedProjectId(project.id); setRecruiterOpen(false); scroll('work'); };
  const heroStyle = { '--pointer-x': '62%', '--pointer-y': '38%' } as CSSProperties;
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setStatus('Sending your note…'); const form = new FormData(event.currentTarget);
    try { const response = await fetch(`${API_URL}/api/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(form)) }); const result = await response.json().catch(() => ({})); if (!response.ok) throw new Error(result.error || 'Unable to send your note.'); setStatus('Message received — thank you.'); event.currentTarget.reset(); } catch (error) { setStatus(error instanceof Error ? error.message : 'Unable to send your note right now. Please use LinkedIn.'); }
  }
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header><button className="wordmark" type="button" onClick={() => scroll('top')} aria-label="Back to top"><strong>Samiksha</strong><span>Nimje</span></button><nav className={menu ? 'open' : ''} aria-label="Primary navigation">{[['work', 'Work'], ['about', 'About'], ['path', 'Approach'], ['contact', 'Contact']].map(([id, label]) => <button type="button" key={id} onClick={() => scroll(id)}>{label}</button>)}</nav><div className="header-actions"><button className="recruiter-trigger" type="button" onClick={() => setRecruiterOpen(true)} aria-haspopup="dialog" aria-expanded={recruiterOpen}>For recruiters</button><button className="icon" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle colour theme">{theme === 'dark' ? <Sun /> : <Moon />}</button><button className="icon mobile" type="button" onClick={() => setMenu(!menu)} aria-label="Toggle menu">{menu ? <X /> : <Menu />}</button></div></header>
    <main id="main">
      <section id="top" className="hero" style={heroStyle} onPointerMove={event => { const rect = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty('--pointer-x', `${((event.clientX - rect.left) / rect.width) * 100}%`); event.currentTarget.style.setProperty('--pointer-y', `${((event.clientY - rect.top) / rect.height) * 100}%`); }}><img className="hero-art" src={heroArt} alt="" aria-hidden="true" /><div className="hero-copy"><p className="eyebrow"><CircleDot /> Curious builder · Nagpur, India</p><p className="welcome">Hello, I’m</p><h1>Samiksha<span>.</span></h1><p className="hero-intro">I turn curiosity into clear, intelligent things people can actually use.</p><div className="hero-actions"><button className="button contrast" type="button" onClick={() => scroll('work')}>Explore my work</button><button className="text-button" type="button" onClick={() => scroll('about')}>A little more about me</button></div></div><aside className="profile-card" aria-label="Samiksha Nimje focus areas"><span className="card-kicker">CURRENT FOCUS</span><strong>Starting with people.<br />Making it useful.</strong><div className="card-grid"><span>CURIOSITY</span><span>CLARITY</span><span>CRAFT</span><span>CARE</span></div><small>Always learning · Class of 2027</small></aside><div className="hero-note"><Sparkles /> Curious by default. Thoughtful by design.</div></section>
      <section id="about" className="about section"><p className="section-label">A LITTLE ABOUT ME</p><div className="about-layout"><div><h2>I like the moment a messy idea becomes <em>clear.</em></h2><p className="lead">I’m a curious builder who enjoys unpacking complicated ideas, finding the human need inside them, and turning that into something clear, useful and considered. I’m studying Computer Science and Design at YCCE, graduating in 2027 with a CGPA of 8.62.</p><div className="mini-facts"><span><BadgeCheck /> Curiosity · clarity · care</span><span><BadgeCheck /> B.Tech · CS &amp; Design · YCCE</span></div></div><div className="about-card"><span>THE THROUGHLINE</span><strong>Understand<br />the person.<br /><em>Build the system.</em></strong><p>Not interested in building for the sake of it. Interested in building things that <em>click.</em></p></div></div></section>
      <ProjectArchive activeProject={activeProject} onSelect={project => setSelectedProjectId(project.id)} />
      <section className="craft section"><p className="section-label">MY WORKBENCH</p><div className="craft-grid"><div><h2>Tools matter. Context matters <em>more.</em></h2><p>I choose technology for the problem in front of me, then make sure the experience still makes sense to a real person.</p><div className="skill-list">{skills.map(skill => <button type="button" className={activeSkill === skill.name ? 'active' : ''} key={skill.name} onClick={() => setActiveSkill(activeSkill === skill.name ? null : skill.name)}>{skill.name}<span>{skill.projects.length}</span></button>)}</div></div><aside className="skill-magnet"><Layers3 /><p>{activeSkill ? `Projects where ${activeSkill} shows up` : 'Choose a skill to connect it with real work.'}</p><div>{(activeSkill ? projects.filter(project => skills.find(skill => skill.name === activeSkill)?.projects.includes(project.id)) : projects).map(project => <button type="button" key={project.id} onClick={() => focusProject(project)}>{project.title}</button>)}</div></aside></div></section>
      <section id="path" className="path section"><p className="section-label">HOW I LIKE TO WORK</p><div className="path-layout"><h2>Thoughtful work has a <em>rhythm.</em></h2><div className="steps">{approach.map(([number, title, copy], index) => <button type="button" key={number} className={activeStep === index ? 'current' : ''} onClick={() => setActiveStep(index)}><span>{number}</span><strong>{title}</strong><p>{copy}</p></button>)}</div></div></section>
      <section id="contact" className="contact"><div><p className="section-label">LET’S TALK</p><h2>Have a thoughtful problem?<br /><em>I’m listening.</em></h2><p>Whether it’s an internship, a project, or simply an interesting idea—I’d love to hear it.</p><div className="socials"><a href="https://github.com/samikshanimje" target="_blank" rel="noreferrer"><Github /> GitHub</a><a href="https://www.linkedin.com/in/samiksha-nimje/" target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a></div></div><form onSubmit={submit}><label>Name<input required name="name" autoComplete="name" /></label><label>Email<input required type="email" name="email" autoComplete="email" /></label><label>Company <small>(optional)</small><input name="company" autoComplete="organization" /></label><label>What’s on your mind?<textarea required name="message" rows={4} /></label><button className="button contact-submit" type="submit">Send a note <Send /></button><p className="form-status" aria-live="polite">{status}</p></form></section>
    </main>
    <footer><span>Designed with curiosity, built with care.</span><button type="button" onClick={() => scroll('top')}>Back to top</button><span>© {new Date().getFullYear()} Samiksha Nimje</span></footer>
    <RecruiterDialog open={recruiterOpen} onClose={() => setRecruiterOpen(false)} onProject={focusProject} />
  </>;
}

createRoot(document.getElementById('root')!).render(<App />);
export default App;
