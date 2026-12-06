import { type CSSProperties, type FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, Check, Code2, Github, Linkedin, Menu, Moon, Send, Sparkles, Sun, X } from 'lucide-react';
import { createRoot } from 'react-dom/client';
import { projects, journey, skills } from './content';
import './styles.css';

const API_URL = (import.meta as ImportMeta & { env?: { VITE_API_URL?: string } }).env?.VITE_API_URL || 'http://localhost:8787';

function App() {
  const [theme, setTheme] = useState<'light'|'dark'>('dark');
  const [menu, setMenu] = useState(false);
  const [recruiter, setRecruiter] = useState(false);
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [status, setStatus] = useState('');
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  const scroll = (id:string) => { document.getElementById(id)?.scrollIntoView({behavior:'smooth'}); setMenu(false); };
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setStatus('Sending…'); const form = new FormData(e.currentTarget);
    try { const r = await fetch(`${API_URL}/api/contact`, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(Object.fromEntries(form))}); const d = await r.json(); if (!r.ok) throw Error(d.error); setStatus('Message sent — thank you.'); e.currentTarget.reset(); }
    catch { setStatus('Contact delivery is not configured yet. Please connect via LinkedIn.'); }
  }
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header><button className="brand" onClick={()=>scroll('top')} aria-label="Back to top">S<span>•</span>N</button><nav className={menu?'open':''} aria-label="Primary navigation">{[['work','Work'],['journey','Journey'],['about','About'],['contact','Contact']].map(([id,label])=><button key={id} onClick={()=>scroll(id)}>{label}</button>)}</nav><div className="header-actions"><button className="quiet" onClick={()=>setRecruiter(!recruiter)} aria-pressed={recruiter}>{recruiter?'Explore mode':'Recruiter mode'}</button><button className="icon" onClick={()=>setTheme(theme==='dark'?'light':'dark')} aria-label="Toggle colour theme">{theme==='dark'?<Sun/>:<Moon/>}</button><button className="icon mobile" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button></div></header>
    <main id="main"><section id="top" className="hero"><div className="eyebrow"><i/> Open to engineering opportunities</div><p className="kicker">SAMIKSHA NIMJE <span>—</span> CREATIVE ENGINEER</p><h1>Engineering<br/><em>with intent.</em></h1><p className="intro">I’m a Computer Science and Design student building intelligent systems and digital experiences that feel considered, useful and human.</p><div className="hero-actions"><button className="button primary" onClick={()=>scroll('work')}>Explore selected work <ArrowUpRight/></button><a className="button" href="https://www.linkedin.com/in/samiksha-nimje/" target="_blank" rel="noreferrer">Connect on LinkedIn <Linkedin/></a></div><div className="orbit" aria-hidden="true"><span>AI / ML</span><span>FULL STACK</span><span>DATA</span><b>SN</b></div></section>
    {recruiter ? <Recruiter scroll={scroll}/> : <>
      <section id="about" className="section about"><p className="label">01 / HELLO</p><div><h2>A curious builder<br/>with a systems mind.</h2><p>I’m based in Nagpur, Maharashtra and pursuing a B.Tech in Computer Science and Design at YCCE (graduating 2027). I’m drawn to the space where thoughtful design meets robust engineering.</p><div className="skill-cloud">{skills.map((s,i)=><span key={s} style={{'--i':i} as CSSProperties}>{s}</span>)}</div></div><aside className="identity"><div className="identity-top">SAMIKSHA.N <Sparkles size={18}/></div><div className="identity-main"><span>CS + DESIGN</span><strong>2027</strong><span>NAGPUR, IN</span></div><p>Move through ideas with clarity.</p></aside></section>
      <section id="work" className="section work"><p className="label">02 / SELECTED WORK</p><div className="section-head"><h2>Projects, not<br/><em>just promises.</em></h2><p>Open a project to see the verified information currently available. Detailed case studies, source links and outcomes will be added when provided.</p></div><div className="projects">{projects.map((p,i)=><button className={'project p'+i} key={p.title} onClick={()=>setActiveProject(i)}><span>{String(i+1).padStart(2,'0')} / {p.domain}</span><h3>{p.title}</h3>{p.subtitle&&<p>{p.subtitle}</p>}<i><ArrowUpRight/></i></button>)}</div></section>
      <section id="journey" className="section journey"><p className="label">03 / THE PATH SO FAR</p><h2>Learning in public.<br/><em>Building with purpose.</em></h2><div className="timeline">{journey.map(([time,role,place])=><article key={role}><time>{time}</time><div><h3>{role}</h3><p>{place}</p></div><span/></article>)}</div></section>
    </>}
    <section id="contact" className="contact"><p className="label">04 / START A CONVERSATION</p><h2>Let’s make<br/><em>something matter.</em></h2><form onSubmit={submit}><label>Name<input required name="name" autoComplete="name"/></label><label>Email<input required type="email" name="email" autoComplete="email"/></label><label>Company <small>(optional)</small><input name="company" autoComplete="organization"/></label><label>Message<textarea required name="message" rows={4}/></label><button className="button primary" type="submit">Send a message <Send/></button><p className="form-status" aria-live="polite">{status}</p></form><div className="socials"><a href="https://github.com/samikshanimje" target="_blank" rel="noreferrer"><Github/> GitHub</a><a href="https://www.linkedin.com/in/samiksha-nimje/" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn</a></div></section></main>
    <footer><span>© {new Date().getFullYear()} Samiksha Nimje</span><span>Designed for clarity & curiosity</span></footer>
    {activeProject !== null && <dialog open aria-modal="true" aria-labelledby="project-title"><button className="dialog-close" onClick={()=>setActiveProject(null)} aria-label="Close project"><X/></button><p className="label">PROJECT / {String(activeProject+1).padStart(2,'0')}</p><h2 id="project-title">{projects[activeProject].title}</h2>{projects[activeProject].subtitle&&<p>{projects[activeProject].subtitle}</p>}<div className="notice"><Check/> <p>This portfolio intentionally only presents verified information. Add the project’s role, stack, architecture, repository, demo, screenshots and measured outcomes to publish a complete case study.</p></div></dialog>}
  </>;
}
function Recruiter({scroll}:{scroll:(x:string)=>void}) { return <section className="recruiter"><p className="label">RECRUITER MODE / A QUICK READ</p><h2>Samiksha Nimje</h2><p>Computer Science and Design student focused on Software Engineering, Full Stack Development, AI/ML and Data Engineering.</p><div className="recruit-grid"><article><b>Education</b><p>B.Tech, Computer Science & Design · YCCE</p><p>2027 · CGPA 8.62</p></article><article><b>Experience</b><p>Data Analyst Intern · Alexler Infotech</p><p>Java Programming Intern · VaultofCodes</p></article><article><b>Leadership</b><p>Database Manager · CodeWare Coding Club</p><p>Google Cloud Facilitator</p></article></div><button className="button primary" onClick={()=>scroll('contact')}>Start a conversation <ArrowUpRight/></button></section> }
createRoot(document.getElementById('root')!).render(<App/>);
export default App;
