import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { SplitText } from 'gsap/SplitText'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { Flip } from 'gsap/Flip'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Github,
  GraduationCap,
  MapPin,
  Menu,
  Sparkles,
  X,
} from 'lucide-react'
import {
  brandPillars,
  navigation,
  profile,
  projectCategories,
  projects,
  skillGroups,
  timelineItems,
} from './data/portfolio'
import { HeroTerminal } from './components/HeroTerminal'
import { BrandOrbitalSvg } from './components/BrandOrbitalSvg'

gsap.registerPlugin(
  useGSAP,
  ScrollTrigger,
  ScrollToPlugin,
  SplitText,
  DrawSVGPlugin,
  Flip,
)

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="section-kicker">{eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  )
}

function ProjectCard({ project, isVisible, isFeaturedLayout }) {
  const Icon = project.icon

  return (
    <article
      className={`project-card panel ${isFeaturedLayout ? 'is-featured' : ''} ${isVisible ? '' : 'is-hidden'}`}
      data-flip-id={`project-${project.number}`}
      aria-hidden={!isVisible}
    >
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
  const [activeSection, setActiveSection] = useState('#home')
  const [activeCategory, setActiveCategory] = useState('all')
  const [copiedLink, setCopiedLink] = useState(false)

  const shellRef = useRef(null)
  const mobileNavRef = useRef(null)
  const copyFeedbackRef = useRef(null)
  const flipStateRef = useRef(null)
  const reducedMotionRef = useRef(false)

  const { contextSafe } = useGSAP(
    () => {
      let isActive = true
      const mm = gsap.matchMedia()

      mm.add(
        {
          isDesktop: '(min-width: 921px)',
          hasFinePointer: '(hover: hover) and (pointer: fine)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { isDesktop, hasFinePointer, reduceMotion } = context.conditions
          reducedMotionRef.current = reduceMotion

          // Scroll progress bar at top of sticky header
          gsap.to('.scroll-progress-bar', {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: 'main',
              start: 'top top',
              end: 'bottom bottom',
              scrub: reduceMotion ? false : 0.25,
            },
          })

          // Active section tracking for navigation links
          ScrollTrigger.create({
            trigger: '#home',
            start: 'top center',
            end: 'bottom center',
            onToggle: (self) => {
              if (self.isActive) setActiveSection('#home')
            },
          })

          navigation.forEach((item) => {
            ScrollTrigger.create({
              trigger: item.href,
              start: 'top 46%',
              end: 'bottom 46%',
              onToggle: (self) => {
                if (self.isActive) setActiveSection(item.href)
              },
            })
          })

          if (reduceMotion) {
            return
          }

          // Hero title SplitText line reveal
          SplitText.create('.hero-title', {
            type: 'lines',
            mask: 'lines',
            autoSplit: true,
            onSplit(self) {
              return gsap.from(self.lines, {
                yPercent: 110,
                autoAlpha: 0,
                duration: 0.78,
                stagger: 0.11,
                ease: 'power3.out',
                clearProps: 'transform,opacity,visibility',
              })
            },
          })

          // Hero entrance timeline
          const heroTl = gsap.timeline({
            defaults: { ease: 'power3.out' },
          })

          heroTl
            .from('.availability-pill', {
              autoAlpha: 0,
              y: 14,
              duration: 0.55,
              clearProps: 'transform,opacity,visibility',
            })
            .from(
              '.hero-eyebrow',
              {
                autoAlpha: 0,
                y: 12,
                duration: 0.48,
                clearProps: 'transform,opacity,visibility',
              },
              '<0.08',
            )
            .from(
              '.hero-description',
              {
                autoAlpha: 0,
                y: 18,
                duration: 0.65,
                clearProps: 'transform,opacity,visibility',
              },
              '<0.24',
            )
            .from(
              '.hero-actions .button',
              {
                autoAlpha: 0,
                y: 16,
                duration: 0.52,
                stagger: 0.08,
                clearProps: 'transform,opacity,visibility',
              },
              '<0.14',
            )
            .from(
              '.hero-meta > span',
              {
                autoAlpha: 0,
                y: 10,
                duration: 0.45,
                stagger: 0.08,
                clearProps: 'transform,opacity,visibility',
              },
              '<0.1',
            )
            .from(
              '.hero-terminal-shell',
              {
                autoAlpha: 0,
                y: 26,
                scale: 0.97,
                duration: 0.85,
                clearProps: 'transform,opacity,visibility',
              },
              0.18,
            )
            .from(
              '.orbital-ring-inner',
              {
                drawSVG: '0%',
                duration: 1.15,
                ease: 'power2.inOut',
              },
              0.25,
            )
            .from(
              '.orbital-ring-outer, .orbital-node',
              {
                autoAlpha: 0,
                scale: 0.92,
                duration: 0.8,
                stagger: 0.08,
                clearProps: 'transform,opacity,visibility',
              },
              0.35,
            )
            .from(
              '.floating-note',
              {
                autoAlpha: 0,
                y: 18,
                x: 10,
                duration: 0.6,
                clearProps: 'transform,opacity,visibility',
              },
              0.55,
            )
            .from(
              '.scroll-cue',
              {
                autoAlpha: 0,
                y: 8,
                duration: 0.5,
                clearProps: 'transform,opacity,visibility',
              },
              0.7,
            )

          // Subtle ambient motion for floating note & orbital nodes
          gsap.to('.floating-note', {
            y: -6,
            duration: 2.8,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          })

          gsap.to('.orbital-ring-outer', {
            rotation: 6,
            transformOrigin: '50% 50%',
            duration: 18,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          })

          // Pointer-reactive ambient spotlight & depth on desktop fine pointers
          let cleanupPointer = null
          if (isDesktop && hasFinePointer) {
            const heroEl = shellRef.current?.querySelector('.hero')
            const glowEl = shellRef.current?.querySelector('.hero-pointer-glow')
            const visualEl = shellRef.current?.querySelector('.hero-terminal-shell')

            if (heroEl && glowEl && visualEl) {
              const xGlow = gsap.quickTo(glowEl, 'x', { duration: 0.65, ease: 'power3.out' })
              const yGlow = gsap.quickTo(glowEl, 'y', { duration: 0.65, ease: 'power3.out' })
              const rxVisual = gsap.quickTo(visualEl, 'rotationY', { duration: 0.5, ease: 'power2.out' })
              const ryVisual = gsap.quickTo(visualEl, 'rotationX', { duration: 0.5, ease: 'power2.out' })

              const onMouseMove = (event) => {
                const rect = heroEl.getBoundingClientRect()
                const relX = event.clientX - rect.left
                const relY = event.clientY - rect.top
                xGlow(relX - 180)
                yGlow(relY - 180)
                rxVisual(gsap.utils.mapRange(0, rect.width, -3, 3, relX))
                ryVisual(gsap.utils.mapRange(0, rect.height, 2.5, -2.5, relY))
              }

              const onMouseLeave = () => {
                rxVisual(0)
                ryVisual(0)
              }

              heroEl.addEventListener('mousemove', onMouseMove)
              heroEl.addEventListener('mouseleave', onMouseLeave)
              cleanupPointer = () => {
                heroEl.removeEventListener('mousemove', onMouseMove)
                heroEl.removeEventListener('mouseleave', onMouseLeave)
              }
            }
          }

          // Brand pillars strip reveal
          gsap.from('.pillar-card', {
            autoAlpha: 0,
            y: 22,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
              trigger: '.pillars-strip',
              start: 'top 86%',
              once: true,
            },
          })

          // Section headings reveal in page order
          gsap.utils.toArray('.content-section .section-heading').forEach((heading) => {
            gsap.from(heading.children, {
              autoAlpha: 0,
              y: 22,
              duration: 0.62,
              stagger: 0.08,
              ease: 'power2.out',
              clearProps: 'transform,opacity,visibility',
              scrollTrigger: {
                trigger: heading,
                start: 'top 86%',
                once: true,
              },
            })
          })

          // About panels & approach steps
          const aboutTl = gsap.timeline({
            defaults: { ease: 'power2.out' },
            scrollTrigger: {
              trigger: '.about-grid',
              start: 'top 83%',
              once: true,
            },
          })

          aboutTl
            .from('.about-panel', {
              autoAlpha: 0,
              y: 24,
              duration: 0.65,
              clearProps: 'transform,opacity,visibility',
            })
            .from(
              '.approach-panel',
              {
                autoAlpha: 0,
                y: 24,
                duration: 0.65,
                clearProps: 'transform,opacity,visibility',
              },
              '<0.1',
            )
            .from(
              '.approach-step',
              {
                autoAlpha: 0,
                x: -12,
                duration: 0.45,
                stagger: 0.09,
                clearProps: 'transform,opacity,visibility',
              },
              '<0.18',
            )

          // Skills grid cards
          gsap.from('.skill-card', {
            autoAlpha: 0,
            y: 26,
            duration: 0.6,
            stagger: 0.09,
            ease: 'power2.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
              trigger: '.skills-grid',
              start: 'top 84%',
              once: true,
            },
          })

          // Projects grid entrance
          gsap.from('.project-filter-bar', {
            autoAlpha: 0,
            y: 14,
            duration: 0.5,
            ease: 'power2.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
              trigger: '.project-filter-bar',
              start: 'top 88%',
              once: true,
            },
          })

          gsap.from('.project-card', {
            autoAlpha: 0,
            y: 28,
            duration: 0.65,
            stagger: 0.11,
            ease: 'power2.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
              trigger: '.projects-grid',
              start: 'top 84%',
              once: true,
            },
          })

          // Experience timeline rail DrawSVG scrub + item entrance
          gsap.fromTo(
            '.timeline-rail-progress',
            { drawSVG: '0%' },
            {
              drawSVG: '100%',
              ease: 'none',
              scrollTrigger: {
                trigger: '.timeline',
                start: 'top 75%',
                end: 'bottom 65%',
                scrub: 0.6,
              },
            },
          )

          gsap.utils.toArray('.timeline-item').forEach((item) => {
            gsap.from(item, {
              autoAlpha: 0,
              y: 24,
              duration: 0.62,
              ease: 'power2.out',
              clearProps: 'transform,opacity,visibility',
              scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                once: true,
              },
            })
          })

          // Contact panel entrance
          gsap.from('.contact-panel', {
            autoAlpha: 0,
            y: 28,
            scale: 0.985,
            duration: 0.7,
            ease: 'power2.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
              trigger: '.contact-panel',
              start: 'top 86%',
              once: true,
            },
          })

          return () => {
            cleanupPointer?.()
          }
        },
      )

      // Recalculate trigger positions once web fonts settle
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          if (isActive) ScrollTrigger.refresh()
        })
      }

      return () => {
        isActive = false
        mm.revert()
      }
    },
    { scope: shellRef },
  )

  // Animate Flip layout transition when project category filter changes
  useGSAP(
    () => {
      if (!flipStateRef.current) return
      const state = flipStateRef.current
      flipStateRef.current = null

      if (reducedMotionRef.current) {
        ScrollTrigger.refresh()
        return
      }

      Flip.from(state, {
        duration: 0.52,
        ease: 'power2.inOut',
        absolute: true,
        scale: true,
        stagger: 0.04,
        onEnter: (elements) =>
          gsap.fromTo(
            elements,
            { autoAlpha: 0, scale: 0.95, y: 16 },
            {
              autoAlpha: 1,
              scale: 1,
              y: 0,
              duration: 0.42,
              ease: 'power2.out',
              clearProps: 'transform,opacity,visibility',
            },
          ),
        onLeave: (elements) =>
          gsap.to(elements, {
            autoAlpha: 0,
            scale: 0.95,
            duration: 0.28,
            ease: 'power2.in',
          }),
        onComplete: () => {
          gsap.set('.project-card:not(.is-hidden)', { clearProps: 'transform,opacity,visibility' })
          ScrollTrigger.refresh()
        },
      })
    },
    { scope: shellRef, dependencies: [activeCategory] },
  )

  // Mobile navigation drawer animation
  useGSAP(
    () => {
      if (!menuOpen || !mobileNavRef.current || reducedMotionRef.current) return

      gsap.from(mobileNavRef.current, {
        autoAlpha: 0,
        y: -12,
        duration: 0.25,
        ease: 'power2.out',
        clearProps: 'transform,opacity,visibility',
      })
      gsap.from(mobileNavRef.current.querySelectorAll('a'), {
        autoAlpha: 0,
        x: -10,
        duration: 0.24,
        stagger: 0.04,
        ease: 'power2.out',
        clearProps: 'transform,opacity,visibility',
      })
    },
    { scope: shellRef, dependencies: [menuOpen] },
  )

  const handleNavClick = contextSafe((event, href) => {
    if (!href.startsWith('#')) return
    event.preventDefault()
    setMenuOpen(false)

    const target = href === '#home' ? 0 : href
    gsap.to(window, {
      duration: reducedMotionRef.current ? 0 : 0.85,
      scrollTo: {
        y: target,
        offsetY: href === '#home' ? 0 : 76,
      },
      ease: 'power3.inOut',
    })
  })

  const handleFilterChange = contextSafe((nextCategory) => {
    if (nextCategory === activeCategory) return
    const cards = shellRef.current?.querySelectorAll('.project-card')
    if (cards?.length) {
      flipStateRef.current = Flip.getState(cards)
    }
    setActiveCategory(nextCategory)
  })

  const handleCopyPortfolioUrl = contextSafe(async () => {
    try {
      await navigator.clipboard.writeText(profile.liveUrl)
      setCopiedLink(true)
      if (!reducedMotionRef.current && copyFeedbackRef.current) {
        gsap.fromTo(
          copyFeedbackRef.current,
          { scale: 0.94 },
          { scale: 1, duration: 0.35, ease: 'back.out(2)' },
        )
      }
      window.setTimeout(() => setCopiedLink(false), 2200)
    } catch {
      window.open(profile.repository, '_blank', 'noreferrer')
    }
  })

  return (
    <div ref={shellRef} className="site-shell">
      <div className="ambient-grid" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-one" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-two" aria-hidden="true" />

      <header className="site-header">
        <div className="scroll-progress-track" aria-hidden="true">
          <div className="scroll-progress-bar" />
        </div>

        <a
          className="brand"
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          aria-label="@xiaoftb, home"
        >
          <span className="brand-at">@</span>xiaoftb
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={activeSection === item.href ? 'is-active' : ''}
              onClick={(e) => handleNavClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          className="header-cta"
          href="#contact"
          onClick={(e) => handleNavClick(e, '#contact')}
        >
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
        <nav
          ref={mobileNavRef}
          className="mobile-nav panel"
          id="mobile-navigation"
          aria-label="Mobile navigation"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={activeSection === item.href ? 'is-active' : ''}
              onClick={(e) => handleNavClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-pointer-glow" aria-hidden="true" />

          <div className="hero-copy">
            <div className="availability-pill">
              <span className="availability-dot" />
              <span>{profile.role}</span>
            </div>

            <p className="hero-eyebrow">HELLO, I'M {profile.name.toUpperCase()}</p>
            <h1 className="hero-title">
              I build digital <span className="gradient-text">experiences</span>
              <br />
              with purpose.
            </h1>
            <p className="hero-description">
              I’m an Informatics Engineering student at {profile.institution} who enjoys
              building practical web applications, crafting intentional motion, and turning
              ideas into clear, maintainable software.
            </p>

            <div className="hero-actions">
              <a
                className="button button-primary"
                href="#projects"
                onClick={(e) => handleNavClick(e, '#projects')}
              >
                Explore my work <ArrowRight size={17} />
              </a>
              <a
                className="button button-secondary"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={17} /> GitHub ({profile.githubHandle})
              </a>
            </div>

            <div className="hero-meta">
              <span>
                <GraduationCap size={16} /> Informatics Engineering
              </span>
              <span>
                <span className="meta-divider" />
                <MapPin size={14} /> {profile.location}
              </span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Interactive developer profile terminal">
            <BrandOrbitalSvg />
            <div className="hero-terminal-shell">
              <HeroTerminal />
            </div>

            <div className="floating-note">
              <span className="floating-note-icon">
                <Sparkles size={16} />
              </span>
              <span>
                <strong>Build. Learn. Improve.</strong>
                <small>One thoughtful system at a time.</small>
              </span>
            </div>
          </div>

          <a
            className="scroll-cue"
            href="#about"
            onClick={(e) => handleNavClick(e, '#about')}
          >
            Scroll to explore <ArrowDown size={14} />
          </a>
        </section>

        <section className="pillars-strip section-wrap" aria-label="Personal brand highlights">
          {brandPillars.map((pillar) => (
            <div className="pillar-card panel" key={pillar.label}>
              <span className="mini-label">{pillar.label.toUpperCase()}</span>
              <strong>{pillar.value}</strong>
              <p>{pillar.detail}</p>
            </div>
          ))}
        </section>

        <section className="content-section section-wrap" id="about">
          <SectionHeading
            eyebrow="01 / ABOUT"
            title="A little about my journey."
            description="Curious about how systems work beneath the surface, motivated by making workflows clearer and more reliable."
          />

          <div className="about-grid">
            <div className="about-panel panel">
              <p>
                I’m an Informatics Engineering student at Universitas Dian Nuswantoro
                (UDINUS), Indonesia. I focus on software engineering and web development,
                particularly building applications that help people organize real-world
                operational workflows.
              </p>
              <p>
                Through a group internship project at RS DKT Kediri, I gained hands-on
                experience developing a web-based hospital information system, managing
                role-scoped data, and collaborating with a team on daily operational features.
              </p>
              <p>
                Alongside web engineering, I’m building practical retail inventory and
                product clustering tools like BibilStock, while sharpening modern frontend
                motion with React and GSAP.
              </p>
            </div>

            <div className="approach-panel panel">
              <p className="mini-label">MY APPROACH</p>
              <h3>Keep the process practical.</h3>
              <div className="approach-list">
                <div className="approach-step">
                  <span>01</span>
                  <p>Understand the real operational problem before writing code.</p>
                </div>
                <div className="approach-step">
                  <span>02</span>
                  <p>Design clear data structures and maintainable UI architecture.</p>
                </div>
                <div className="approach-step">
                  <span>03</span>
                  <p>Use purposeful motion and feedback to clarify user interactions.</p>
                </div>
                <div className="approach-step">
                  <span>04</span>
                  <p>Learn from real usage, iterate, and keep improving.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="content-section section-wrap" id="skills">
          <SectionHeading
            eyebrow="02 / SKILLS"
            title="Tools in my toolbox."
            description="Technologies I have used in projects and continue strengthening through hands-on practice."
          />

          <div className="skills-grid">
            {skillGroups.map(({ title, description, icon: Icon, skills }) => (
              <article className="skill-card panel" key={title}>
                <div className="skill-icon">
                  <Icon size={21} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="skill-tags">
                  {skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section section-wrap" id="projects">
          <div className="projects-header-row">
            <SectionHeading
              eyebrow="03 / SELECTED WORK"
              title="Projects and exploration."
              description="Practical development work and academic research that reflect how I learn, build, and solve problems."
            />

            <div className="project-filter-bar" role="tablist" aria-label="Filter projects by focus">
              {projectCategories.map((category) => {
                const isSelected = activeCategory === category.id
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`filter-pill ${isSelected ? 'is-active' : ''}`}
                    onClick={() => handleFilterChange(category.id)}
                  >
                    {category.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="projects-grid">
            {projects.map((project) => {
              const isVisible =
                activeCategory === 'all' || project.filterGroup === activeCategory
              const isFeaturedLayout = activeCategory === 'all' && project.featured
              return (
                <ProjectCard
                  key={project.number}
                  project={project}
                  isVisible={isVisible}
                  isFeaturedLayout={isFeaturedLayout}
                />
              )
            })}
          </div>
        </section>

        <section className="content-section section-wrap" id="experience">
          <SectionHeading
            eyebrow="04 / BACKGROUND"
            title="Learning through experience."
            description="My academic path and practical project experience shaping how I build software."
          />

          <div className="timeline">
            <svg
              className="timeline-rail-svg"
              viewBox="0 0 4 400"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line
                x1="2"
                y1="0"
                x2="2"
                y2="400"
                stroke="rgba(4, 226, 183, 0.16)"
                strokeWidth="2"
              />
              <line
                className="timeline-rail-progress"
                x1="2"
                y1="0"
                x2="2"
                y2="400"
                stroke="#04E2B7"
                strokeWidth="2"
              />
            </svg>

            {timelineItems.map((item) => {
              const Icon = item.icon
              return (
                <article className="timeline-item" key={item.id}>
                  <div className="timeline-icon">
                    <Icon size={20} />
                  </div>
                  <div className="timeline-content panel">
                    <div className="timeline-heading">
                      <div>
                        <p className="mini-label">{item.kicker}</p>
                        <h3>{item.title}</h3>
                        <p className="timeline-subtitle">{item.subtitle}</p>
                      </div>
                      {item.badgeTone === 'success' ? (
                        <span className="status status-success">
                          <span className="status-dot" />
                          {item.badge}
                        </span>
                      ) : (
                        <span className="timeline-type">{item.badge}</span>
                      )}
                    </div>
                    <p className="timeline-description">{item.description}</p>
                    <div className="timeline-tags">
                      {item.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-panel">
            <div className="contact-glow" aria-hidden="true" />
            <div className="contact-content">
              <p className="section-kicker">05 / CONTACT</p>
              <h2>Let's build something useful.</h2>
              <p>
                Open to collaborating on web projects, exploring software engineering
                opportunities, and sharing work in progress on GitHub.
              </p>
              <div className="contact-actions">
                <a
                  className="button button-primary"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit my GitHub <ArrowUpRight size={17} />
                </a>
                <button
                  ref={copyFeedbackRef}
                  type="button"
                  className="button button-secondary"
                  onClick={handleCopyPortfolioUrl}
                >
                  {copiedLink ? <Check size={16} /> : <Copy size={16} />}
                  {copiedLink ? 'Portfolio URL copied' : 'Copy portfolio link'}
                </button>
              </div>
            </div>
            <div className="contact-mark" aria-hidden="true">
              <Github size={76} strokeWidth={1} />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a
          className="brand footer-brand"
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
        >
          <span className="brand-at">@</span>xiaoftb
        </a>
        <p>© {new Date().getFullYear()} {profile.name}. Built with React, Vite & GSAP.</p>
        <div className="footer-links">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
          >
            <Github size={18} />
          </a>
          <a
            href={profile.repository}
            target="_blank"
            rel="noreferrer"
            aria-label="Portfolio source code"
          >
            <ExternalLink size={17} />
          </a>
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            aria-label="Back to top"
          >
            <ArrowUpRight size={18} />
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
