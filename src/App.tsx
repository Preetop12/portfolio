import { useEffect, useState } from "react";
import {
  ArrowDownRight, ArrowUpRight, BrainCircuit, Code2, Github, Linkedin,
  Mail, Menu, Moon, Sun, Sparkles, X
} from "lucide-react";

const projects = [
  { n: "01", title: "NoBrokerCars", type: "FULL-STACK PRODUCT", desc: "A premium Indian automotive marketplace concept focused on a zero-brokerage buying and selling experience.", tags: ["React", "Vite", "Firebase", "GSAP"], url: "https://github.com/Preetop12/Nobrokercars", mark: "NBC", tone: "violet", detail: "A vehicle marketplace concept with curated inventory, responsive UI, Firebase integration, dark/light mode, and direct seller contact flows." },
  { n: "02", title: "AI Study Planner", type: "GENERATIVE AI", desc: "An AI-assisted study planning application designed to turn learning goals into actionable study sessions.", tags: ["React", "Gemini API", "AI"], url: "https://github.com/Preetop12/AI-BASED-STUDYPLANNER", mark: "EDU", tone: "mint", detail: "An education-focused workflow with AI-assisted planning. The public repository includes setup instructions for the Gemini API." },
  { n: "03", title: "Machine Learning Project", type: "MACHINE LEARNING", desc: "An end-to-end machine learning project exploring the workflow from data preparation to model development.", tags: ["Python", "Machine Learning"], url: "https://github.com/Preetop12/ML-Project", mark: "ML", tone: "blue", detail: "A public repository described as an end-to-end machine learning project." },
  { n: "04", title: "AI Planner", type: "AI APPLICATION", desc: "A separate implementation of an AI-based study planner with a Gemini-powered setup.", tags: ["JavaScript", "Gemini API"], url: "https://github.com/Preetop12/ai-planner", mark: "PLAN", tone: "amber", detail: "A lightweight public AI study planner project with local setup instructions." }
];

const skillGroups = [
  { title: "LANGUAGES", items: ["Python", "JavaScript", "Java", "C / C++", "PHP", "SQL"] },
  { title: "AI & DATA", items: ["Machine Learning", "Deep Learning", "NLP", "TensorFlow", "PyTorch", "Pandas"] },
  { title: "WEB & BACKEND", items: ["React", "HTML / CSS", "Node.js", "Django", "FastAPI", "Firebase"] },
  { title: "TOOLS & PLATFORMS", items: ["Git & GitHub", "Google Cloud", "Vercel", "MySQL", "Supabase", "Power BI"] }
];

export default function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="grain" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">P.</span><span>PREET PATEL</span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#about" onClick={closeMenu}>About</a><a href="#work" onClick={closeMenu}>Work</a><a href="#skills" onClick={closeMenu}>Skills</a><a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <div className="nav-actions">
          <button className="icon-btn" aria-label="Toggle theme" onClick={() => setDark(!dark)}>{dark ? <Sun size={17}/> : <Moon size={17}/>}</button>
          <a className="nav-cta" href="mailto:preetrakeshbhaipatel123@gmail.com">Let's talk <ArrowUpRight size={15}/></a>
          <button className="icon-btn menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"/> OPEN TO INTERNSHIP OPPORTUNITIES</div>
            <h1>Building at the<br/><span className="serif-word">intersection</span> of<br/>AI & software.</h1>
            <p className="hero-lede">I'm <strong>Preet Patel</strong> — a Computer Engineering student and developer interested in turning complex ideas into useful, intelligent products.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <ArrowDownRight size={17}/></a>
              <a className="text-link" href="https://github.com/Preetop12" target="_blank" rel="noreferrer"><Github size={17}/> GitHub profile <ArrowUpRight size={14}/></a>
            </div>
            <div className="hero-meta"><span>BASED IN INDIA</span><i/><span>COMPUTER ENGINEERING</span><i/><span>CLASS OF '27</span></div>
          </div>
          <div className="hero-art" aria-label="Abstract computational artwork">
            <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-orbit orbit-three"/>
            <div className="art-core"><BrainCircuit size={66} strokeWidth={1.1}/><span>THINK<br/>BUILD<br/>REFINE</span></div>
            <div className="art-label label-top"><span className="tiny-square"/> SYSTEMS / 001</div>
            <div className="art-label label-bottom">IDEAS INTO IMPACT <ArrowUpRight size={13}/></div>
            <div className="floating-chip chip-a"><Code2 size={14}/> CODE</div>
            <div className="floating-chip chip-b"><Sparkles size={14}/> INTELLIGENCE</div>
          </div>
          <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
        </section>

        <section className="intro-band"><div className="section-wrap intro-inner">
          <span className="section-index">01 / A LITTLE ABOUT ME</span>
          <p>I enjoy working across the stack — from <em>data and models</em> to the interfaces people actually use.</p>
          <a href="#about" className="round-link" aria-label="Read about me"><ArrowDownRight/></a>
        </div></section>

        <section className="about section-wrap section-block" id="about">
          <div className="section-heading"><span className="section-index">02 / ABOUT</span><span className="heading-rule"/></div>
          <div className="about-grid">
            <div><h2>Curious by nature.<br/><span className="serif-word">Engineer</span> by practice.</h2></div>
            <div className="about-body">
              <p className="large-copy">I’m a Computer Engineering student (Class of 2027) with a growing focus on AI/ML engineering and full-stack development.</p>
              <p>I like understanding how things work, experimenting with new tools, and building projects that connect machine learning with real-world workflows. My interests span generative AI, data science, backend systems, and thoughtful product design.</p>
              <div className="about-facts">
                <div><span>01</span><strong>AI / ML</strong><small>Models, data & applied AI</small></div>
                <div><span>02</span><strong>DEVELOPMENT</strong><small>Web apps & backend systems</small></div>
                <div><span>03</span><strong>LEARNING</strong><small>Build, test, improve</small></div>
              </div>
            </div>
          </div>
        </section>

        <section className="work-section section-block" id="work"><div className="section-wrap">
          <div className="section-heading"><span className="section-index">03 / SELECTED WORK</span><span className="heading-rule"/><span className="heading-note">A FEW THINGS I'VE BUILT</span></div>
          <div className="work-title-row"><h2>Selected <span className="serif-word">projects.</span></h2><span className="project-count">04 — FEATURED</span></div>
          <div className="project-grid">{projects.map(project => (
            <button type="button" className={"project-card " + project.tone} key={project.n} onClick={() => setSelected(project)}>
              <div className="project-top"><span>{project.n} / {project.type}</span><span className="project-open"><ArrowUpRight size={18}/></span></div>
              <div className="project-visual"><div className="visual-grid"/><span className="visual-mark">{project.mark}</span><div className="visual-orb"/></div>
              <div className="project-info"><h3>{project.title}</h3><p>{project.desc}</p><div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
            </button>
          ))}</div>
          <div className="all-work"><span>MORE EXPERIMENTS, REPOS & ITERATIONS</span><a href="https://github.com/Preetop12?tab=repositories" target="_blank" rel="noreferrer">Browse all repositories <ArrowUpRight size={16}/></a></div>
        </div></section>

        <section className="skills section-wrap section-block" id="skills">
          <div className="section-heading"><span className="section-index">04 / TOOLKIT</span><span className="heading-rule"/></div>
          <div className="skills-layout">
            <div><h2>Tools I use.<br/><span className="serif-word">Ideas I explore.</span></h2><p className="muted-copy">A practical toolkit that keeps evolving with every project.</p></div>
            <div className="skill-groups">{skillGroups.map((group, index) => (
              <div className="skill-group" key={group.title}><span className="skill-number">0{index + 1}</span><div><h3>{group.title}</h3><div className="skill-pills">{group.items.map(item => <span key={item}>{item}</span>)}</div></div></div>
            ))}</div>
          </div>
        </section>

        <section className="contact-section" id="contact"><div className="section-wrap contact-inner">
          <div className="section-heading"><span className="section-index">05 / GET IN TOUCH</span><span className="heading-rule"/></div>
          <span className="contact-kicker"><span className="status-dot"/> OPEN TO LEARNING & COLLABORATION</span>
          <h2>Have an idea?<br/><span className="serif-word">Let's build it.</span></h2>
          <a className="contact-email" href="mailto:preetrakeshbhaipatel123@gmail.com">preetrakeshbhaipatel123@gmail.com <ArrowUpRight/></a>
          <div className="contact-links">
            <a href="https://github.com/Preetop12" target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={13}/></a>
            <a href="https://linkedin.com/in/preetpatel-71501a290" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={13}/></a>
            <a href="mailto:preetrakeshbhaipatel123@gmail.com"><Mail size={16}/> Email <ArrowUpRight size={13}/></a>
          </div>
        </div></section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">P.</span><span>PREET PATEL</span></a><span>DESIGNED & BUILT WITH CURIOSITY</span><span>© {new Date().getFullYear()} PREET PATEL</span></footer>

      {selected && <div className="modal-backdrop" role="presentation" onClick={() => setSelected(null)}><div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={event => event.stopPropagation()}>
        <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close project details"><X/></button>
        <span className="section-index">{selected.n} / {selected.type}</span><h2 id="modal-title">{selected.title}</h2><p>{selected.detail}</p>
        <div className="tag-row">{selected.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <a className="button button-primary modal-link" href={selected.url} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={16}/></a>
      </div></div>}
    </div>
  );
}
