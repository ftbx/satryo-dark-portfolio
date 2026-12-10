import { useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail,
  Menu, X, Code2, Layers3, Terminal, Database, Globe2, Sparkles,
  ExternalLink, MapPin, GraduationCap
} from 'lucide-react'

const projects = [
  {
    number: '01',
    name: 'Simpel DKT',
    type: 'Web Application · Internship Project',
    description: 'A web-based information system to support room operations, attendance, and shift scheduling at RS DKT Kediri.',
    stack: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    status: 'Completed',
    accent: 'from-blue-500/20 to-cyan-400/5',
    icon: Layers3,
  },
  {
    number: '02',
    name: 'BibilStock',
    type: 'Inventory · Personal Project',
    description: 'An inventory and stock-management project focused on making product data and day-to-day store operations easier to manage.',
    stack: ['Web Development', 'Database', 'UI Design'],
    status: 'In Development',
    accent: 'from-violet-500/20 to-blue-400/5',
    icon: Database,
  },
  {
    number: '03',
    name: 'More Projects',
    type: 'Experiments · Learning',
    description: 'A space for upcoming experiments, small tools, and new things built while learning software development.',
    stack: ['React', 'JavaScript', 'Exploration'],
    status: 'Coming Soon',
    accent: 'from-sky-500/20 to-indigo-400/5',
    icon: Terminal,
  },
]

const skills = [
  { name: 'Frontend', items: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'], icon: Code2 },
  { name: 'Backend', items: ['PHP', 'Laravel'], icon: Terminal },
  { name: 'Database', items: ['MySQL'], icon: Database },
  { name: 'Tools & Workflow', items: ['Git', 'GitHub', 'VS Code', 'Figma'], icon: Layers3 },
]

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="section-kicker font-mono text-xs uppercase mb-3">{eyebrow}</p>
      <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">{title}</h2>
      {description && <p className="muted mt-4 leading-7">{description}</p>}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navItems = ['About', 'Skills', 'Projects', 'Contact']

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-x-0 top-0 h-[760px]" />
      <div className="glow pointer-events-none absolute -top-48 left-1/2 h-[560px] w-[780px] -translate-x-1/2" />

      <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-5 py-6 sm:px-8">
        <a href="#home" className="flex items-center gap-3" onClick={closeMenu}>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10 font-mono text-sm font-bold text-blue-300">S.</span>
          <span className="font-bold tracking-tight text-white">satryo<span className="text-blue-400">.</span></span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map(item => <a key={item} className="nav-link text-sm" href={`#${item.toLowerCase()}`}>{item}</a>)}
          <a href="#contact" className="rounded-full border border-blue-400/40 px-5 py-2.5 text-sm font-semibold text-blue-200 transition hover:bg-blue-500/10">Let's talk <ArrowUpRight className="ml-1 inline" size={15} /></a>
        </nav>
        <button className="rounded-lg border border-white/10 p-2 text-white md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      {menuOpen && (
        <nav className="panel relative z-30 mx-5 mb-4 flex flex-col gap-4 rounded-2xl p-5 md:hidden">
          {navItems.map(item => <a key={item} className="nav-link" href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="text-blue-300" href="#contact" onClick={closeMenu}>Let's talk ↗</a>
        </nav>
      )}

      <main>
        <section id="home" className="relative mx-auto grid min-h-[650px] max-w-6xl items-center gap-14 px-5 pb-24 pt-20 sm:px-8 lg:grid-cols-[1.2fr_.8fr] lg:pt-24">
          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[.06] px-4 py-2 text-xs text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
              Open to opportunities & collaboration
            </div>
            <p className="section-kicker font-mono text-xs uppercase mb-5">Hello, I'm Satryo</p>
            <h1 className="max-w-3xl text-5xl font-extrabold leading-[1.08] tracking-[-.055em] text-white sm:text-6xl lg:text-7xl">
              Turning ideas into <span className="blue-gradient">digital experiences.</span>
            </h1>
            <p className="muted mt-7 max-w-xl text-base leading-8 sm:text-lg">
              Informatics Engineering student interested in software development, web technologies, and building practical digital solutions.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#projects" className="rounded-full bg-blue-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-400">Explore my work <ArrowRight className="ml-2 inline" size={16} /></a>
              <a href="#contact" className="rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-white/35 hover:bg-white/[.04]">Get in touch</a>
            </div>
            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-4 text-sm muted">
              <span className="flex items-center gap-2"><MapPin size={15} className="text-blue-300" /> Indonesia</span>
              <span className="flex items-center gap-2"><GraduationCap size={16} className="text-blue-300" /> Informatics Engineering</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="glow absolute inset-0 scale-125" />
            <div className="panel relative rounded-[2rem] p-5 sm:p-7">
              <div className="mb-8 flex items-center justify-between">
                <span className="font-mono text-xs text-slate-400">PROFILE_OVERVIEW</span>
                <span className="flex gap-1.5"><i className="h-2 w-2 rounded-full bg-red-400/80"/><i className="h-2 w-2 rounded-full bg-yellow-400/80"/><i className="h-2 w-2 rounded-full bg-emerald-400/80"/></span>
              </div>
              <div className="flex h-28 w-28 items-center justify-center rounded-3xl border border-blue-300/20 bg-gradient-to-br from-blue-500/25 to-indigo-500/5 text-4xl font-extrabold text-blue-200">S.</div>
              <h3 className="mt-6 text-2xl font-bold text-white">Satryo</h3>
              <p className="mt-1 text-sm text-blue-300">Aspiring Software Developer</p>
              <div className="my-6 h-px bg-white/10" />
              <div className="space-y-4 font-mono text-xs">
                <div className="flex justify-between gap-4"><span className="text-slate-500">FOCUS</span><span className="text-slate-200">Web Development</span></div>
                <div className="flex justify-between gap-4"><span className="text-slate-500">CURRENTLY</span><span className="text-slate-200">Building & Learning</span></div>
                <div className="flex justify-between gap-4"><span className="text-slate-500">BASED IN</span><span className="text-slate-200">Indonesia</span></div>
              </div>
              <div className="mt-7 flex items-center gap-2 rounded-xl border border-blue-400/15 bg-blue-400/[.06] p-3 text-xs text-blue-200">
                <Sparkles size={15} /> Always curious. Always building.
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-white/10 bg-[#111827] p-4 shadow-xl sm:block">
              <p className="font-mono text-[10px] text-slate-500">LATEST INTEREST</p>
              <p className="mt-1 text-sm font-semibold text-white">Frontend Engineering</p>
            </div>
          </div>
          <a href="#about" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-slate-500 transition hover:text-white md:flex">Scroll to explore <ArrowDown size={14}/></a>
        </section>

        <section id="about" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8">
          <SectionTitle eyebrow="01 / About me" title="A little about my journey." description="I enjoy understanding how things work and turning that knowledge into useful applications." />
          <div className="grid gap-5 md:grid-cols-[1.25fr_.75fr]">
            <div className="panel rounded-3xl p-7 sm:p-9">
              <p className="leading-8 text-slate-300">
                I'm an Informatics Engineering student who is exploring the world of software development. My experience includes working on web-based information systems, managing application data, and collaborating on projects that solve practical problems.
              </p>
              <p className="mt-5 leading-8 text-slate-400">
                I'm currently strengthening my skills in frontend development while continuing to learn how complete applications are designed, built, and maintained.
              </p>
            </div>
            <div className="panel flex flex-col justify-between rounded-3xl p-7">
              <div><p className="font-mono text-xs text-blue-300">MY APPROACH</p><h3 className="mt-4 text-2xl font-bold text-white">Learn by building.</h3></div>
              <div className="mt-8 space-y-4">
                {['Curiosity first', 'Build practical solutions', 'Improve through iteration'].map((x, i) => <div className="flex items-center gap-3 text-sm text-slate-300" key={x}><span className="font-mono text-xs text-blue-400">0{i+1}</span>{x}</div>)}
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8">
          <SectionTitle eyebrow="02 / Skills" title="Tools in my toolbox." description="Technologies I've worked with or am actively learning. This list will grow as I build more." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map(({name, items, icon: Icon}) => (
              <div key={name} className="panel rounded-2xl p-6">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300"><Icon size={20}/></div>
                <h3 className="font-bold text-white">{name}</h3>
                <div className="mt-5 flex flex-wrap gap-2">{items.map(item => <span key={item} className="rounded-lg border border-white/10 bg-white/[.035] px-2.5 py-1.5 text-xs text-slate-300">{item}</span>)}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8">
          <SectionTitle eyebrow="03 / Selected work" title="Things I've worked on." description="A selection of projects, experiments, and practical applications. More details and screenshots can be added as each project is documented." />
          <div className="grid gap-5 lg:grid-cols-3">
            {projects.map(({number, name, type, description, stack, status, accent, icon: Icon}) => (
              <article key={name} className="project-card panel overflow-hidden rounded-3xl">
                <div className={`relative flex h-44 items-center justify-center bg-gradient-to-br ${accent}`}>
                  <div className="absolute inset-0 grid-bg opacity-50" />
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-white/15 bg-[#0b1220]/70 text-blue-200 shadow-2xl"><Icon size={32}/></div>
                  <span className="absolute left-5 top-5 font-mono text-xs text-slate-400">{number} / PROJECT</span>
                  <span className="absolute right-5 top-5 rounded-full border border-white/10 bg-black/20 px-3 py-1 font-mono text-[10px] text-slate-300">{status}</span>
                </div>
                <div className="p-6">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-blue-300">{type}</p>
                  <h3 className="mt-3 text-xl font-bold text-white">{name}</h3>
                  <p className="muted mt-3 min-h-[84px] text-sm leading-7">{description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{stack.map(s => <span key={s} className="rounded-md bg-white/[.06] px-2 py-1 text-[10px] text-slate-300">{s}</span>)}</div>
                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-500"><span>Project overview</span><ArrowUpRight size={16} className="text-blue-300"/></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionTitle eyebrow="04 / Background" title="Learning through experience." />
          <div className="panel rounded-3xl p-7 sm:p-9">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div><p className="font-mono text-xs text-blue-300">EDUCATION</p><h3 className="mt-2 text-xl font-bold text-white">Informatics Engineering</h3><p className="mt-1 text-sm text-slate-400">Universitas Dian Nuswantoro (UDINUS)</p></div>
              <span className="w-fit rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-slate-400">Academic journey</span>
            </div>
            <div className="my-7 h-px bg-white/10" />
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div><p className="font-mono text-xs text-blue-300">INTERNSHIP PROJECT</p><h3 className="mt-2 text-xl font-bold text-white">RS DKT Kediri — Simpel DKT</h3><p className="mt-1 max-w-2xl text-sm leading-7 text-slate-400">Collaborated on the development of a web-based system supporting attendance, room operations, and shift scheduling.</p></div>
              <span className="w-fit rounded-full border border-emerald-400/20 bg-emerald-400/[.06] px-3 py-1 font-mono text-xs text-emerald-300">Completed</span>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8">
          <div className="relative overflow-hidden rounded-[2rem] border border-blue-400/20 bg-gradient-to-br from-blue-500/15 via-[#111827] to-[#0b101a] p-8 sm:p-12">
            <div className="glow absolute -right-32 -top-48 h-96 w-96" />
            <div className="relative max-w-2xl">
              <p className="section-kicker font-mono text-xs uppercase">05 / Contact</p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">Have a project in mind?</h2>
              <p className="mt-5 leading-8 text-slate-300">I'm always interested in learning, collaborating, and discussing ideas. Feel free to reach out.</p>
              <a href="mailto:your-email@example.com" className="mt-8 inline-flex items-center rounded-full bg-blue-500 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-400">Say hello <Mail className="ml-2" size={16}/></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-col gap-5 border-t border-white/10 px-5 py-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} Satryo. Built with React & Tailwind CSS.</p>
        <div className="flex items-center gap-5">
          <a className="transition hover:text-white" href="https://github.com/your-username" target="_blank" rel="noreferrer"><Github size={17}/></a>
          <a className="transition hover:text-white" href="https://linkedin.com/in/your-username" target="_blank" rel="noreferrer"><Linkedin size={17}/></a>
          <a className="transition hover:text-white" href="mailto:your-email@example.com"><Mail size={17}/></a>
          <a className="flex items-center gap-1 transition hover:text-white" href="#home">Back to top <ArrowUpRight size={13}/></a>
        </div>
      </footer>
    </div>
  )
}

export default App
