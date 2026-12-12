import {
  Briefcase,
  Code2,
  Compass,
  Database,
  GraduationCap,
  Layers3,
  PackageCheck,
  Server,
  Terminal,
} from 'lucide-react'

export const profile = {
  name: 'Satryo',
  brandHandle: '@xiaoftb',
  fullTitle: '@xiaoftb — Satryo Developer Portfolio',
  role: 'Informatics Engineering Student · Web Developer',
  institution: 'Universitas Dian Nuswantoro (UDINUS)',
  location: 'Indonesia',
  github: 'https://github.com/ftbx',
  githubHandle: '@ftbx',
  repository: 'https://github.com/ftbx/satryo-dark-portfolio',
  liveUrl: 'https://ftbx.github.io/satryo-dark-portfolio/',
}

export const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const brandPillars = [
  {
    label: 'Primary Focus',
    value: 'Practical Web Systems',
    detail: 'Clean interfaces backed by structured data',
  },
  {
    label: 'Academic Base',
    value: 'UDINUS · Informatics',
    detail: 'Software engineering & applied web systems',
  },
  {
    label: 'Core Stack',
    value: 'React · Laravel · SQL',
    detail: 'Full-cycle frontend & backend workflows',
  },
  {
    label: 'Motion Craft',
    value: 'GSAP Choreography',
    detail: 'Timeline, ScrollTrigger & accessible motion',
  },
]

export const terminalTabs = [
  {
    id: 'profile',
    label: 'profile.js',
    command: 'cat ~/xiaoftb/profile.js',
    comment: '/* Personal brand snapshot */',
    declaration: 'const developer = {',
    closing: '}',
    entries: [
      { key: 'handle', value: "'@xiaoftb'" },
      { key: 'name', value: "'Satryo'" },
      { key: 'campus', value: "'UDINUS, Indonesia'" },
      { key: 'mindset', value: "'Build with purpose'" },
    ],
    prompt: 'ready_to_build',
    statusText: 'AVAILABLE TO EXPLORE',
  },
  {
    id: 'stack',
    label: 'stack.json',
    command: 'jq . ~/xiaoftb/stack.json',
    comment: '/* Everyday tools & frameworks */',
    declaration: '{',
    closing: '}',
    entries: [
      { key: '"frontend"', value: "['React', 'Tailwind', 'GSAP']" },
      { key: '"backend"', value: "['PHP', 'Laravel']" },
      { key: '"database"', value: "['MySQL', 'SQLite']" },
      { key: '"workflow"', value: "['Git', 'Vite', 'GitHub']" },
    ],
    prompt: 'stack_verified',
    statusText: 'REACT · LARAVEL · GSAP',
  },
  {
    id: 'principles',
    label: 'craft.sh',
    command: './craft.sh --principles',
    comment: '# How I approach software',
    declaration: 'const craft = {',
    closing: '}',
    entries: [
      { key: 'step_01', value: "'Clarify the real problem'" },
      { key: 'step_02', value: "'Keep architecture maintainable'" },
      { key: 'step_03', value: "'Polish UX with intent'" },
      { key: 'step_04', value: "'Iterate from feedback'" },
    ],
    prompt: 'ship_clean_code',
    statusText: 'PRACTICAL BY DESIGN',
  },
]

export const skillGroups = [
  {
    title: 'Frontend & Motion',
    description: 'Building responsive, interactive interfaces',
    icon: Code2,
    skills: ['React', 'JavaScript', 'GSAP', 'Tailwind CSS', 'HTML5 / CSS3'],
  },
  {
    title: 'Backend',
    description: 'Application logic, auth, and APIs',
    icon: Server,
    skills: ['PHP', 'Laravel'],
  },
  {
    title: 'Database',
    description: 'Structured relational application data',
    icon: Database,
    skills: ['MySQL', 'SQLite'],
  },
  {
    title: 'Tools & Workflow',
    description: 'Everyday version control and bundling',
    icon: Terminal,
    skills: ['Git', 'GitHub', 'VS Code', 'Vite'],
  },
]

export const projectCategories = [
  { id: 'all', label: 'All Work' },
  { id: 'systems', label: 'Web Systems' },
  { id: 'frontend', label: 'Frontend & Motion' },
]

export const projects = [
  {
    number: '01',
    name: 'SIMPEL DKT',
    filterGroup: 'systems',
    featured: true,
    category: 'Internship · Web application',
    summary:
      'A web-based information system developed to support attendance, room operations, and employee shift scheduling at RS DKT Kediri.',
    details: [
      'Integrated role-based dashboards and access for anggota, karu, and superadmin.',
      'Worked on shift management for anggota and attendance recap with export support.',
      'Supported room-scoped data and operational workflows for the hospital unit.',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    status: 'Completed',
    statusTone: 'success',
    icon: Layers3,
    note: 'Developed as a group internship project. Source code is not published.',
  },
  {
    number: '02',
    name: 'BibilStock',
    filterGroup: 'systems',
    featured: false,
    category: 'Inventory & POS · Web application',
    summary:
      'A retail stock management, point-of-sale transaction, and product clustering web application built to streamline daily store operations and sales reporting.',
    details: [
      'Manages product catalog, categories, stock adjustments, and stock movement history with weighted retail support.',
      'Handles POS transaction recording, cancellations, and downloadable sales reports.',
      'Includes clustering dataset views and CSV/result exports for product analysis.',
    ],
    technologies: ['Laravel', 'PHP', 'Tailwind CSS', 'Vite'],
    status: 'Active build',
    statusTone: 'info',
    icon: PackageCheck,
    note: 'Built with Laravel 13 and Tailwind CSS for retail inventory and analytics.',
  },
  {
    number: '03',
    name: 'Personal Portfolio',
    filterGroup: 'frontend',
    featured: false,
    category: 'Personal project · Website',
    summary:
      'A responsive portfolio engineered with React, Vite, and GSAP choreography to present my personal brand, technical stack, and selected projects.',
    details: [
      'Built as a single-page React application with accessible navigation and motion.',
      'Choreographed with GSAP ScrollTrigger, SplitText, ScrambleText, DrawSVG, and Flip.',
      'Deployed automatically via GitHub Actions to GitHub Pages.',
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'GSAP'],
    status: 'Live source',
    statusTone: 'info',
    icon: Compass,
    href: profile.repository,
    linkLabel: 'View source code',
    note: 'Actively maintained and evolved as a showcase of frontend craft.',
  },
]

export const timelineItems = [
  {
    id: 'edu',
    icon: GraduationCap,
    kicker: 'EDUCATION',
    title: 'Universitas Dian Nuswantoro',
    subtitle: 'Teknik Informatika · Semarang, Indonesia',
    badge: 'Academic journey',
    badgeTone: 'neutral',
    description:
      'Studying the fundamentals of computing and developing a strong foundation in software engineering, web technologies, and data-driven applications.',
    tags: ['Software Engineering', 'Web Systems', 'Data & Algorithms'],
  },
  {
    id: 'intern',
    icon: Briefcase,
    kicker: 'INTERNSHIP PROJECT',
    title: 'RS DKT Kediri · SIMPEL DKT',
    subtitle: 'Web application development · Team project',
    badge: 'Completed',
    badgeTone: 'success',
    description:
      'Contributed to role-based dashboard integration, shift management, attendance recap and export workflows, and room-specific operational access in a web-based information system.',
    tags: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
  },
]
