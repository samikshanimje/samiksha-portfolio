import { type CSSProperties, type FormEvent, useEffect, useMemo, useState } from 'react';
import { BadgeCheck, CircleDot, Code2, Github, Layers3, Linkedin, Menu, Moon, Send, Sparkles, Sun, X } from 'lucide-react';
import { createRoot } from 'react-dom/client';
import { approach, projects, skills, type Project } from './content';
import { heroArt } from './heroArt';
import './styles.css';

const API_URL = (import.meta as ImportMeta & { env?: { VITE_API_URL?: string } }).env?.VITE_API_URL || 'http://localhost:8787';
type Filter = 'All' | Project['category'];

function ProjectGlyph({ project }: { project: Project }) {
  if (project.visual === 'ecg') return <div className="glyph ecg-glyph" aria-hidden="true"><svg viewBox="0 0 300 160"><path d="M0 88h48l16-36 24 77 28-98 25 57h45l15-24 18 24h81"/></svg><span>LIVE SIGNAL</span></div>;
  if (project.visual === 'waste') return <div className="glyph waste-glyph" aria-hidden="true"><i/><i/><i/><b>↺</b></div>;
  if (project.visual === 'serena') return <div className="glyph serena-glyph" aria-hidden="true"><span/><span/><span/><b>◌</b></div>;
  return <div className="glyph portfolio-glyph" aria-hidden="true"><span>×</span><span>+</span><span>÷</span><b>360</b></div>;
}

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [menu, setMenu] = useState(false);
  const [recruiter, setRecruiter] = useState(false);
  const [filter, setFilter] = useState<Filter>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [status, setStatus] = useState('');
  const [pointer, setPointer] = useState({ x: 62, y: 38 });
  const visibleProjects = useMemo(() => projects.filter(project => (filter === 'All' ? true : project.category === filter)), [filter]);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  const scroll = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenu(false); };
  const heroStyle = { '--pointer-x': `${pointer.x}%`, '--pointer-y': `${pointer.y}%` } as CSSProperties;
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setStatus('Sending your note…'); const form = new FormData(e.currentTarget);
    try {
      const response = await fetch(`${API_URL}/api/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(form)) });
      const result = await response.json(); if (!response.ok) throw new Error(result.error); setStatus('Message sent — thank you.'); e.currentTarget.reset();
    } catch { setStatus('Direct message delivery is being connected. Please use LinkedIn for now.'); }
  }
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header>
      <button className="wordmark" onClick={() => scroll('top')} aria-label="Back to top"><strong>Samiksha</strong><span>Nimje</span></button>
      <nav className={menu ? 'open' : ''} aria-label="Primary navigation">
        {[['work', 'Work'], ['about', 'About'], ['path', 'Path'], ['contact', 'Contact']].map(([id, label]) => <button key={id} onClick={() => scroll(id)}>{label}</button>)}
      </nav>
      <div className="header-actions">
        <button className="mode" onClick={() => setRecruiter(!recruiter)} aria-pressed={recruiter}>{recruiter ? 'Explore view' : 'Recruiter view'}</button>
        <button className="icon" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle colour theme">{theme === 'dark' ? <Sun /> : <Moon />}</button>
        <button className="icon mobile" onClick={() => setMenu(!menu)} aria-label="Toggle menu">{menu ? <X /> : <Menu />}</button>
      </div>
    </header>
    <main id="main">
      {recruiter ? <Recruiter scroll={scroll} /> : <>
        <section id="top" className="hero" style={heroStyle} onPointerMove={event => { const rect = event.currentTarget.getBoundingClientRect(); setPointer({ x: ((event.clientX - rect.left) / rect.width) * 100, y: ((event.clientY - rect.top) / rect.height) * 100 }); }}>
          <img className="hero-art" src={heroArt} alt="" aria-hidden="true" />
          <div className="hero-copy"><p className="eyebrow"><CircleDot /> COMPUTER SCIENCE + DESIGN · NAGPUR, INDIA</p><p className="welcome">Hello, I’m</p><h1>Samiksha<span>.</span></h1><p className="hero-intro">I turn complex ideas into intelligent, human-centred things people can actually use.</p><div className="hero-actions"><button className="button contrast" onClick={() => scroll('work')}>See what I’m building</button><button className="text-button" onClick={() => scroll('about')}>A little more about me</button></div></div>
          <div className="portrait profile-card" aria-label="Samiksha Nimje profile card"><div className="portrait-ring"/><span className="card-kicker">CURRENTLY</span><strong>Making systems<br/>feel more human.</strong><div className="card-grid"><span>SOFTWARE</span><span>AI / ML</span><span>DATA</span><span>DESIGN</span></div><small>Nagpur, India · Class of 2027</small></div>
          <div className="hero-note one"><Sparkles /> Ideas deserve a point of view.</div><div className="hero-note two"><Code2 /> Building across software, AI & data.</div>
        </section>
        <section id="about" className="about section"><div className="section-label"><span>01</span> A LITTLE ABOUT ME</div><div className="about-layout"><div><h2>I like the moment a messy idea becomes <em>clear.</em></h2><p className="lead">I’m a Computer Science and Design student at YCCE, graduating in 2027 with a CGPA of 8.62. I care about the engineering underneath an experience—and the feeling it leaves with the person using it.</p><div className="mini-facts"><span><BadgeCheck /> B.Tech · CS & Design</span><span><BadgeCheck /> AI / ML · Full stack · Data</span></div></div><div className="about-photo about-card"><span>THE THROUGHLINE</span><strong>Understand<br/>the person.<br/><em>Build the system.</em></strong><p>Not interested in building for the sake of it. Interested in building things that <em>click.</em></p></div></div></section>
        <section id="work" className="work section"><div className="work-top"><div><div className="section-label"><span>02</span> SELECTED WORK</div><h2>Four worlds I’ve been <em>building in.</em></h2></div><p className="work-intro">Tap a project to open its story. Every detail below comes from the project source—not a made-up portfolio summary.</p></div><div className="filters" aria-label="Filter projects">{(['All', 'AI / ML', 'Full stack', 'AI + IoT'] as Filter[]).map(item => <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div><div className="project-stage">{visibleProjects.map((project, index) => <article className={`project-card ${project.id}`} key={project.id} style={{ '--accent': project.accent, '--delay': `${index * 80}ms` } as CSSProperties}><ProjectGlyph project={project} /><div className="project-card-copy"><p className="project-type">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p><div className="project-card-foot"><span>{project.eyebrow}</span><button onClick={() => setActiveProject(project)} aria-label={`Open ${project.title} story`}>Open story</button></div></div></article>)}</div></section>
        <section className="craft section"><div className="section-label"><span>03</span> MY WORKBENCH</div><div className="craft-grid"><div><h2>Tools matter. Context matters <em>more.</em></h2><p>I choose technology for the problem in front of me, then make sure the experience still makes sense to a real person.</p><div className="skill-list">{skills.map(skill => <button className={activeSkill === skill.name ? 'active' : ''} key={skill.name} onClick={() => setActiveSkill(activeSkill === skill.name ? null : skill.name)}>{skill.name}<span>{skill.projects.length}</span></button>)}</div></div><aside className="skill-magnet"><Layers3 /><p>{activeSkill ? `Projects where ${activeSkill} shows up` : 'Pick a skill to see where it connects.'}</p><div>{(activeSkill ? projects.filter(project => skills.find(skill => skill.name === activeSkill)?.projects.includes(project.id)) : projects).map(project => <button key={project.id} onClick={() => setActiveProject(project)}>{project.title}</button>)}</div></aside></div></section>
        <section id="path" className="path section"><div className="section-label"><span>04</span> HOW I LIKE TO WORK</div><div className="path-layout"><h2>Thoughtful work has a <em>rhythm.</em></h2><div className="steps">{approach.map(([number, title, copy], index) => <button key={number} className={activeStep === index ? 'current' : ''} onClick={() => setActiveStep(index)}><span>{number}</span><strong>{title}</strong><p>{copy}</p></button>)}</div></div></section>
      </>}
      <section id="contact" className="contact"><div><div className="section-label"><span>05</span> LET’S TALK</div><h2>Have a thoughtful problem?<br/><em>I’m listening.</em></h2><p>Whether it’s an internship, a project, or simply an interesting idea—I’d love to hear it.</p><div className="socials"><a href="https://github.com/samikshanimje" target="_blank" rel="noreferrer"><Github /> GitHub</a><a href="https://www.linkedin.com/in/samiksha-nimje/" target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a></div></div><form onSubmit={submit}><label>Name<input required name="name" autoComplete="name"/></label><label>Email<input required type="email" name="email" autoComplete="email"/></label><label>Company <small>(optional)</small><input name="company" autoComplete="organization"/></label><label>What’s on your mind?<textarea required name="message" rows={4}/></label><button className="button contrast" type="submit">Send a note <Send /></button><p className="form-status" aria-live="polite">{status}</p></form></section>
    </main>
    <footer><span>Designed with curiosity, built with care.</span><button onClick={() => scroll('top')}>Back to top</button><span>© {new Date().getFullYear()} Samiksha Nimje</span></footer>
    {activeProject && <dialog open aria-modal="true" aria-labelledby="project-title"><button className="dialog-close" onClick={() => setActiveProject(null)} aria-label="Close project story"><X /></button><div className="dialog-visual" style={{ '--accent': activeProject.accent } as CSSProperties}><ProjectGlyph project={activeProject} /></div><div className="dialog-copy"><p className="project-type">{activeProject.category} · PROJECT STORY</p><h2 id="project-title">{activeProject.title}</h2><p className="dialog-lead">{activeProject.story}</p>{activeProject.fact && <p className="project-fact"><BadgeCheck /> {activeProject.fact}</p>}<div className="stack">{activeProject.stack.map(technology => <span key={technology}>{technology}</span>)}</div><a className="button contrast" href={activeProject.repo} target="_blank" rel="noreferrer"><Github /> Explore the source</a></div></dialog>}
  </>;
}

function Recruiter({ scroll }: { scroll: (id: string) => void }) {
  return <section className="recruiter"><p className="eyebrow"><BadgeCheck /> RECRUITER VIEW · THE QUICK READ</p><div className="recruiter-hero"><div className="recruiter-stamp">SAMIKSHA<br/>NIMJE</div><div><h1>Samiksha<br/><em>Nimje</em></h1><p>Computer Science and Design student building at the intersection of full-stack development, AI / ML and data.</p></div></div><div className="recruiter-grid"><article><b>Education</b><p>B.Tech, Computer Science & Design<br/>YCCE · 2027 · CGPA 8.62</p></article><article><b>Experience</b><p>Data Analyst Intern · Alexler Infotech<br/>Java Programming Intern · VaultofCodes</p></article><article><b>Leadership</b><p>Database Manager · CodeWare Coding Club<br/>Google Cloud Facilitator</p></article><article><b>Featured work</b><p>NiveshCore360 · Serena<br/>Smart Waste · Smart ECG</p></article></div><button className="button contrast" onClick={() => scroll('contact')}>Start a conversation</button></section>;
}

createRoot(document.getElementById('root')!).render(<App/>);
export default App;
