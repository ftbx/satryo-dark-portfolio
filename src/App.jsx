import { useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Database,
  ExternalLink,
  FileCode2,
  Github,
  GraduationCap,
  Layers3,
  Menu,
  Server,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react'

const profile = {
  name: 'Satryo',
  location: 'Indonesia',
  github: 'https://github.com/ftbx',
  repository: 'https://github.com/ftbx/satryo-dark-portfolio',
}

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

const skillGroups = [
  {
    title: 'Frontend',
    description: 'Building responsive interfaces',
    icon: Code2,
    skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    description: 'Application logic and APIs',
    icon: Server,
    skills: ['PHP', 'Laravel'],
  },
  {
    title: 'Database',
    description: 'Structured application data',
    icon: Database,
    skills: ['MySQL'],
  },
  {
    title: 'Tools & workflow',
    description: 'Everyday development tools',
    icon: Terminal,
    skills: ['Git', 'GitHub', 'VS Code', 'Vite'],
  },
]

const projects = [
  {
    number: '01',
    name: 'SIMPEL DKT',
    category: 'Internship · Web application',
    summary:
      'A web-based information system developed to support attendance, room operations, and employee shift scheduling at RS DKT Kediri.',
    details: [
      'Integrated role-based dashboards and access for anggota, karu, and superadmin.',
      'Worked on shift management for anggota and attendance recap with export support.',
      'Supported room-scoped data and operational workflows for the unit.',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    status: 'Completed',
    statusTone: 'success',
    icon: Layers3,
    note: 'Developed as a group internship project. Source code is not published.',
  },
  {
    number: '02',
    name: 'ANTAM Gold Price Forecasting',
    category: 'Academic research · Proposal',
    summary:
      'A planned comparison of Simple Moving Average and ARIMA for predicting daily ANTAM gold selling prices.',
    details: [
      'Uses daily historical selling-price data from the official Logam Mulia website.',
      'Defines the study period as 2023–2026.',
      'Uses walk-forward validation to compare prediction errors across both methods.',
    ],
    technologies: ['Time Series', 'SMA', 'ARIMA', 'Walk-Forward Validation'],
    status: 'Proposal',
    statusTone: 'info',
    icon: FileCode2,
    note: 'Currently at the proposal stage; implementation and evaluation are planned for the next phase.',
  },
  {
    number: '03',
    name: 'Personal Portfolio',
    category: 'Personal project · Website',
    summary:
      'A responsive portfolio website to introduce my background, highlight selected work, and share the tools I use.',
    details: [
      'Built as a single-page React application.',
      'Designed with a responsive dark interface and accessible navigation.',
      'Prepared for deployment through GitHub Pages.',
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'Lucide'],
    status: 'Live source',
    statusTone: 'info',
    icon: Code2,
    href: profile.repository,
    linkLabel: 'View source code',
    note: 'This website is also an ongoing project that I will improve over time.',
  },
]

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="section-kicker">{eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  )
}

function ProjectCard({ project }) {
  const Icon = project.icon

  return (
    <article className="project-card panel">
      <div className="project-topline">
        <span className="project-number">{project.number} / SELECTED WORK</span>
        <span className={`status status-${project.statusTone}`}>
          <span className="status-dot" />
          {project.status}
        </span>
      </div>

      <div className="project-icon">
        <Icon size={25} strokeWidth={1.7} />
      </div>

      <p className="project-category">{project.category}</p>
      <h3>{project.name}</h3>
      <p className="project-summary">{project.summary}</p>

      <ul className="project-details">
        {project.details.map((detail) => (
          <li key={detail}>
            <Check size={15} aria-hidden="true" />
            <span>{detail}</span>
          </li>
        ))}
      </ul>

      <div className="project-tags">
        {project.technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>

      <div className="project-footer">
        <span>{project.note}</span>
        {project.href ? (
          <a href={project.href} target="_blank" rel="noreferrer" aria-label={project.linkLabel}>
            {project.linkLabel}
            <ExternalLink size={14} />
          </a>
        ) : null}
      </div>
    </article>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="ambient-grid" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-one" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-two" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Satryo, home">
          <span className="brand-mark">S.</span>
          <span>satryo<span className="brand-dot">.</span></span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>

        <a className="header-cta" href="#contact">
          Let's connect <ArrowUpRight size={15} />
        </a>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      {menuOpen ? (
        <nav className="mobile-nav panel" id="mobile-navigation" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
          ))}
        </nav>
      ) : null}

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability-pill">
              <span className="availability-dot" />
              <span>Informatics Engineering student · Developer</span>
            </div>

            <p className="hero-eyebrow">HELLO, I'M {profile.name.toUpperCase()}</p>
            <h1>
              I build digital
              <span className="gradient-text"> experiences</span>
              <br />
              with purpose.
            </h1>
            <p className="hero-description">
              I’m an Informatics Engineering student who enjoys building practical web
              applications, exploring new technologies, and turning ideas into useful
              digital solutions.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowRight size={17} />
              </a>
              <a className="button button-secondary" href={profile.github} target="_blank" rel="noreferrer">
                <Github size={17} /> GitHub profile
              </a>
            </div>

            <div className="hero-meta">
              <span><GraduationCap size={16} /> Informatics Engineering</span>
              <span><span className="meta-divider" />{profile.location}</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Developer profile overview">
            <div className="terminal-window panel">
              <div className="terminal-bar">
                <div className="window-controls" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
                <span>satryo@portfolio: ~</span>
                <span className="terminal-menu">•••</span>
              </div>

              <div className="terminal-content">
                <p className="terminal-muted">/* A little introduction */</p>
                <p><span className="terminal-purple">const</span> <span className="terminal-blue">developer</span> = {'{'}</p>
                <div className="terminal-indent">
                  <p><span className="terminal-key">name</span>: <span className="terminal-green">'Satryo'</span>,</p>
                  <p><span className="terminal-key">focus</span>: <span className="terminal-green">'Web Development'</span>,</p>
                  <p><span className="terminal-key">basedIn</span>: <span className="terminal-green">'Indonesia'</span>,</p>
                  <p><span className="terminal-key">mindset</span>: <span className="terminal-green">'Keep learning'</span></p>
                </div>
                <p>{'}'}</p>
                <div className="terminal-prompt">
                  <span>➜</span> ready_to_build<span className="terminal-cursor">_</span>
                </div>
              </div>

              <div className="terminal-bottom">
                <span><span className="terminal-live-dot" /> AVAILABLE TO EXPLORE</span>
                <span>REACT · VITE</span>
              </div>
            </div>

            <div className="floating-note">
              <span className="floating-note-icon"><Sparkles size={16} /></span>
              <span><strong>Build. Learn. Improve.</strong><small>One project at a time.</small></span>
            </div>
            <div className="visual-orbit orbit-one" aria-hidden="true" />
            <div className="visual-orbit orbit-two" aria-hidden="true" />
          </div>

          <a className="scroll-cue" href="#about">
            Scroll to explore <ArrowDown size={14} />
          </a>
        </section>

        <section className="content-section section-wrap" id="about">
          <SectionHeading
            eyebrow="01 / ABOUT"
            title="A little about my journey."
            description="Curious about how things work, motivated by the process of making them better."
          />

          <div className="about-grid">
            <div className="about-panel panel">
              <p>
                I’m an Informatics Engineering student at Universitas Dian Nuswantoro
                (UDINUS), Indonesia. I’m interested in software development, especially
                web technologies and applications that help people manage real-world
                workflows.
              </p>
              <p>
                Through a group internship project at RS DKT Kediri, I gained experience
                working with a web-based information system, handling application data,
                and collaborating to build features for daily operations.
              </p>
              <p>
                I’m continuing to strengthen my development skills through academic
                work, personal projects, and hands-on experimentation.
              </p>
            </div>

            <div className="approach-panel panel">
              <p className="mini-label">MY APPROACH</p>
              <h3>Keep the process practical.</h3>
              <div className="approach-list">
                <div><span>01</span><p>Understand the problem before writing code.</p></div>
                <div><span>02</span><p>Build solutions that are clear and maintainable.</p></div>
                <div><span>03</span><p>Learn from feedback and keep improving.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="content-section section-wrap" id="skills">
          <SectionHeading
            eyebrow="02 / SKILLS"
            title="Tools in my toolbox."
            description="Technologies I have worked with or am actively developing my skills in."
          />

          <div className="skills-grid">
            {skillGroups.map(({ title, description, icon: Icon, skills }) => (
              <article className="skill-card panel" key={title}>
                <div className="skill-icon"><Icon size={21} /></div>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="skill-tags">
                  {skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section section-wrap" id="projects">
          <SectionHeading
            eyebrow="03 / SELECTED WORK"
            title="Projects and exploration."
            description="A few examples of practical development work and topics I’m currently exploring. Each one reflects a different part of my learning journey."
          />

          <div className="projects-grid">
            {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
          </div>
        </section>

        <section className="content-section section-wrap" id="experience">
          <SectionHeading
            eyebrow="04 / BACKGROUND"
            title="Learning through experience."
            description="My academic path and the practical experience that has shaped how I approach software development."
          />

          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-icon"><GraduationCap size={20} /></div>
              <div className="timeline-content panel">
                <div className="timeline-heading">
                  <div>
                    <p className="mini-label">EDUCATION</p>
                    <h3>Universitas Dian Nuswantoro</h3>
                    <p className="timeline-subtitle">Teknik Informatika</p>
                  </div>
                  <span className="timeline-type">Academic journey</span>
                </div>
                <p className="timeline-description">
                  Studying the fundamentals of computing and developing an interest in
                  software engineering, web development, and data-driven applications.
                </p>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-icon"><Briefcase size={19} /></div>
              <div className="timeline-content panel">
                <div className="timeline-heading">
                  <div>
                    <p className="mini-label">INTERNSHIP PROJECT</p>
                    <h3>RS DKT Kediri · SIMPEL DKT</h3>
                    <p className="timeline-subtitle">Web application development · Team project</p>
                  </div>
                  <span className="status status-success"><span className="status-dot" />Completed</span>
                </div>
                <p className="timeline-description">
                  Contributed to role-based dashboard integration, shift management,
                  attendance recap and export workflows, and room-specific operational
                  access in a web-based information system.
                </p>
                <div className="timeline-tags">
                  <span>Laravel</span><span>PHP</span><span>MySQL</span><span>JavaScript</span>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-panel">
            <div className="contact-glow" aria-hidden="true" />
            <div className="contact-content">
              <p className="section-kicker">05 / CONTACT</p>
              <h2>Let's build something useful.</h2>
              <p>
                Have an idea, a project, or an opportunity to collaborate?
                You can find my public work and reach me through GitHub.
              </p>
              <a className="button button-primary" href={profile.github} target="_blank" rel="noreferrer">
                Visit my GitHub <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="contact-mark" aria-hidden="true"><Github size={76} strokeWidth={1} /></div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">S.</span>
          <span>satryo<span className="brand-dot">.</span></span>
        </a>
        <p>© {new Date().getFullYear()} {profile.name}. Built with React & Vite.</p>
        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={18} /></a>
          <a href={profile.repository} target="_blank" rel="noreferrer" aria-label="Portfolio source code"><ExternalLink size={17} /></a>
          <a href="#home" aria-label="Back to top"><ArrowUpRight size={18} /></a>
        </div>
      </footer>
    </div>
  )
}

export default App
