import { type FormEvent, useEffect, useState } from 'react';
import { Github, Linkedin, Menu, Moon, Send, Sun, X } from 'lucide-react';
import { createRoot } from 'react-dom/client';
import { approach, projects, type Project } from './content';
import { ProjectAtlas, TechnologyAtlas } from './ProjectAtlas';
import { About, Hero, RecruiterDialog } from './Sections';
import './styles.css';
import './atlas.css';
import './intro.css';

const API_URL = (import.meta as ImportMeta & { env?: { VITE_API_URL?: string } }).env?.VITE_API_URL || 'http://localhost:8787';

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [menu, setMenu] = useState(false);
  const [recruiterOpen, setRecruiterOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<Project['id']>('nivesh');
  const [activeStep, setActiveStep] = useState(0);
  const [status, setStatus] = useState('');
    useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  const scroll = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenu(false); };
  const showCase = (id: Project['id']) => { setSelectedProjectId(id); setRecruiterOpen(false); scroll('work'); };
  const focusProject = (project: Project) => showCase(project.id);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setStatus('Sending your note…'); const form = new FormData(event.currentTarget);
    try { const response = await fetch(`${API_URL}/api/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(form)) }); const result = await response.json().catch(() => ({})); if (!response.ok) throw new Error(result.error || 'Unable to send your note.'); setStatus('Message received — thank you.'); event.currentTarget.reset(); } catch (error) { setStatus(error instanceof Error ? error.message : 'Unable to send your note right now. Please use LinkedIn.'); }
  }
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header><button className="wordmark" type="button" onClick={() => scroll('top')} aria-label="Back to top"><strong>Samiksha</strong><span>Nimje</span></button><nav className={menu ? 'open' : ''} aria-label="Primary navigation">{[['work', 'Work'], ['about', 'About'], ['path', 'Approach'], ['contact', 'Contact']].map(([id, label]) => <button type="button" key={id} onClick={() => scroll(id)}>{label}</button>)}</nav><div className="header-actions"><button className="recruiter-trigger" type="button" onClick={() => setRecruiterOpen(true)} aria-haspopup="dialog" aria-expanded={recruiterOpen}>For recruiters</button><button className="icon" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle colour theme">{theme === 'dark' ? <Sun /> : <Moon />}</button><button className="icon mobile" type="button" onClick={() => setMenu(!menu)} aria-label="Toggle menu">{menu ? <X /> : <Menu />}</button></div></header>
    <main id="main">
      <Hero onExplore={() => scroll('work')} onRecruiters={() => setRecruiterOpen(true)} onCase={showCase} />
      <About onCase={showCase} />
      <ProjectAtlas activeId={selectedProjectId} onSelect={setSelectedProjectId} />
      <TechnologyAtlas onJump={showCase} />
      <section id="path" className="path section"><p className="section-label">HOW I LIKE TO WORK</p><div className="path-layout"><h2>Thoughtful work has a <em>rhythm.</em></h2><div className="steps">{approach.map(([number, title, copy], index) => <button type="button" key={number} className={activeStep === index ? 'current' : ''} onClick={() => setActiveStep(index)}><span>{number}</span><strong>{title}</strong><p>{copy}</p></button>)}</div></div></section>
      <section id="contact" className="contact"><div><p className="section-label">LET’S TALK</p><h2>Have a thoughtful problem?<br /><em>I’m listening.</em></h2><p>Whether it’s an internship, a project, or simply an interesting idea—I’d love to hear it.</p><div className="socials"><a href="https://github.com/samikshanimje" target="_blank" rel="noreferrer"><Github /> GitHub</a><a href="https://www.linkedin.com/in/samiksha-nimje/" target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a></div></div><form onSubmit={submit}><label>Name<input required name="name" autoComplete="name" /></label><label>Email<input required type="email" name="email" autoComplete="email" /></label><label>Company <small>(optional)</small><input name="company" autoComplete="organization" /></label><label>What’s on your mind?<textarea required name="message" rows={4} /></label><button className="button contact-submit" type="submit">Send a note <Send /></button><p className="form-status" aria-live="polite">{status}</p></form></section>
    </main>
    <footer><span>Designed with curiosity, built with care.</span><button type="button" onClick={() => scroll('top')}>Back to top</button><span>© {new Date().getFullYear()} Samiksha Nimje</span></footer>
    <RecruiterDialog open={recruiterOpen} onClose={() => setRecruiterOpen(false)} onProject={focusProject} onContact={() => { setRecruiterOpen(false); scroll('contact'); }} />
  </>;
}

createRoot(document.getElementById('root')!).render(<App />);
export default App;
