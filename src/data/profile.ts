import type {
  CoreStackBlock,
  EducationItem,
  Skill,
  Stat,
  TimelineItem,
} from './types';

const env = import.meta.env as Record<string, string | undefined>;

export const SITE_URL = env.VITE_SITE_URL || 'https://dhanism.vercel.app';
export const SITE_NAME = 'Dhanis Fathan Gunawan';
export const SITE_TITLE = 'Dhanis Fathan Gunawan — Full Stack Developer';
export const SITE_DESCRIPTION =
  'Portfolio of Dhanis Fathan Gunawan — a full stack developer crafting web applications, systems, and immersive digital experiences.';

export const SOCIALS = {
  github: 'https://github.com/Dhnth',
  linkedin: 'https://www.linkedin.com/in/dhanis-fathan-gunawan-8b1909388/',
  instagram: 'https://www.instagram.com/dhan_1s/',
  email: 'fathangunawan19@gmail.com',
} as const;

export const LOCATION = 'Banjar, West Java, Indonesia';

export const HERO = {
  label: '01 / MY NAME IS',
  name: ['Dhanis Fathan', 'Gunawan'],
  role: 'Software Engineering Student & Full-Stack Web Developer',
  description:
    'Full-Stack Web Developer and Software Engineering student crafting performant web applications, clean backend architectures, and thoughtful user interfaces.',
  sideLeft: 'EST. 2026 / ID',
  sideRight: 'SCROLL',
  watermark: 'DHANIS',
} as const;

export const QUOTE = 'A good project is a finished project.';

export const APPROACH = [
  'I believe software engineering should be as thoughtful visually as it is technically. From designing responsive design systems in Figma to developing full-stack web applications, my goal is to build software that scales effortlessly.',
  'By combining modern frameworks like Next.js and Laravel with clean database architecture, I focus on delivering speed, maintainability, and refined user experience.',
] as const;

export const CORE_STACK: CoreStackBlock[] = [
  { label: 'Frontend', items: 'Next.js, React, Tailwind CSS, GSAP, TypeScript' },
  { label: 'Backend', items: 'Laravel, PostgreSQL, REST APIs, Node.js' },
  { label: 'Design & UI', items: 'Figma, Minimalist UI Systems, Prototyping' },
  { label: 'Environment', items: 'Arch Linux, Hyprland, Git, Vercel' },
];

export const SKILLS: Skill[] = [
  {
    name: 'HTML 5',
    level: 'Intermediate',
    status: 'Learning',
    desc: 'Know some basic HTML tags from practice and small projects.',
    doc: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
  },
  {
    name: 'CSS 3',
    level: 'Intermediate',
    status: 'Learning',
    desc: 'Know basic CSS properties and pseudo-classes for styling web pages.',
    doc: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
  },
  {
    name: 'JavaScript',
    level: 'Intermediate',
    status: 'Learning',
    desc: 'Know the basics of JavaScript like variables, functions, and DOM manipulation.',
    doc: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  },
  {
    name: 'PHP',
    level: 'Beginner',
    status: 'Learning',
    desc: 'Know basic PHP, including using POST methods and connecting to databases.',
    doc: 'https://www.php.net/docs.php',
  },
  {
    name: 'Tailwind CSS',
    level: 'Intermediate',
    status: 'Learning',
    desc: 'Know how to use Tailwind for styling based on basic CSS knowledge.',
    doc: 'https://tailwindcss.com/docs',
  },
  {
    name: 'Python',
    level: 'Beginner',
    status: 'Learning',
    desc: 'Know Python basics like data types, operators, and variables.',
    doc: 'https://docs.python.org/3/',
  },
  {
    name: 'Figma',
    level: 'Beginner',
    status: 'Learning',
    desc: 'Know the basics of Figma such as creating frames and prototypes.',
    doc: 'https://help.figma.com/',
  },
  {
    name: 'Node.JS',
    level: 'Beginner',
    status: 'Learning',
    desc: 'Know the basic concept of Node.js like server and backend, still learning more.',
    doc: 'https://nodejs.org/en/docs/',
  },
  {
    name: 'Next.JS',
    level: 'Beginner',
    status: 'Learning',
    desc: 'Know the basics of Next.js and used it to build this portfolio.',
    doc: 'https://nextjs.org/docs',
  },
  {
    name: 'React.JS',
    level: 'Beginner',
    status: 'Learning',
    desc: 'Building dynamic user interfaces with reusable component architecture.',
    doc: 'https://react.dev/',
  },
  {
    name: 'GSAP',
    level: 'Beginner',
    status: 'Learning',
    desc: 'Learning tweens, timelines, and ScrollTrigger for high-end web animation.',
    doc: 'https://gsap.com/docs/',
  },
  {
    name: 'Lenis',
    level: 'Beginner',
    status: 'Learning',
    desc: 'Learning Lenis for buttery-smooth scrolling experiences on the web.',
    doc: 'https://lenis.darkroom.engineering/',
  },
  {
    name: 'Unity',
    level: 'Beginner',
    status: 'Learning',
    desc: 'Learning Unity basics: scenes, GameObjects, and simple C# scripting.',
    doc: 'https://docs.unity3d.com/',
  },
  {
    name: 'Canva',
    level: 'Beginner',
    status: 'Learning',
    desc: 'Creating designs, presentations, and social media graphics with Canva.',
    doc: 'https://www.canva.com/help/',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'SMKN 1 BANJAR',
    period: '2024 — present',
    major: 'Software Engineering Major (RPL)',
    description:
      'Focused on web application development, object-oriented programming, relational databases, and modern software engineering practices.',
    maps: 'https://maps.app.goo.gl/WwH3P7oY9cH2KLow8',
  },
  {
    institution: 'SMP NEGERI 8 BANJAR',
    period: '2021 — 2024',
    description:
      'Junior high school education with early focus on logic, basic programming concepts, and computer literacy.',
    maps: 'https://maps.app.goo.gl/JEGWYTSwqi18stn77',
  },
  {
    institution: 'SD NEGERI 2 KUJANGSARI',
    period: '2015 — 2021',
    description: 'Elementary school education.',
    maps: 'https://maps.app.goo.gl/AjXCE48fmWS3c57n9',
  },
];

export const ACADEMIC_HIGHLIGHT = {
  title: 'Extracurricular Attendance App & Digital Guestbook',
  description:
    'Developed web-based management systems using Laravel & Next.js to automate guest tracking and real-time student attendance management.',
} as const;

export const STATS: Stat[] = [
  { value: '15', label: 'Certificates' },
  { value: '03', label: 'Featured Projects' },
  { value: '14', label: 'Skills Tracked' },
  { value: '01', label: 'Competition Finalist' },
];

export const TIMELINE: TimelineItem[] = [
  {
    year: '2024 — present',
    title: 'SMKN 1 BANJAR',
    desc: 'Vocational high school — software engineering track.',
  },
  {
    year: '2026',
    title: 'Coding Camp',
    desc: '15 certificates across Dicoding, IDCamp & Coding Camp in web development.',
  },
  {
    year: '2025',
    title: 'MIA Finalis 10 Besar',
    desc: 'Finalist, Web in Action — Multimedia in Action 2025, UPN Veteran Jakarta.',
  },
  {
    year: '2021 — 2024',
    title: 'SMP NEGERI 8 BANJAR',
    desc: 'Junior high school education.',
  },
  {
    year: '2015 — 2021',
    title: 'SD NEGERI 2 KUJANGSARI',
    desc: 'Elementary school education.',
  },
];

export const ABOUT = {
  watermark: 'ABOUT',
  label: '01 / PROFILE',
  title: 'Architecting digital permanence through code.',
  description:
    'A software engineering student and full-stack web developer specializing in scalable systems and immersive digital experiences — merging architectural rigor with modern frameworks to construct robust web and interactive applications, driven by high-contrast aesthetics and structural clarity.',
  location: 'Banjar, West Java / ID — EST. 2026',
  parameters: [
    { label: 'Experience', value: '03', suffix: 'YRS' },
  ],
  facts: {
    coreStack: ['Next.js', 'Tailwind', 'PostgreSQL'],
    focusAreas: ['System Architecture', 'Interactive Web Apps', 'Responsive Web Apps'],
  },
  skillsQuote: 'Good design is obvious. Great design is transparent.',
  trajectoryTitle: 'Want the full breakdown? Head to the summary.',
  trajectoryBody:
    'From my approach and workflow to the tools I reach for every day — the summary page brings together everything about how I work, what I build, and where I am headed next.',
} as const;

export const SUMMARY = {
  watermark: 'SHORT',
  label: '01 / OVERVIEW',
  title: 'Everything about me, distilled.',
  description:
    'A quick, honest snapshot of who I am right now — a software engineering student and full-stack web developer from Banjar, Indonesia. Skills, certificates, projects, and the road that led here, all in one place.',
  meta: 'Software Engineering Student / ID',
  ctaLabel: "LET'S TALK",
  ctaTitle: "Let's build something great together.",
  ctaBody:
    'Open for internships, collaborations, and interesting projects. If you think I can help — or just want to talk shop — my inbox is always open.',
} as const;

export const HOME_SECTIONS = {
  workLabel: 'SELECTED WORKS',
  workTitle: 'WORK',
  workDescription:
    'A collection of architectural web applications, systems, and immersive digital experiences crafted with precision.',
  aboutLabel: 'PHILOSOPHY & SKILLS',
  aboutTitle: 'ABOUT ME',
  aboutDescription:
    'I craft digital products focusing on simplicity, scalable architecture, and micro-interactions.',
  certificatesLabel: 'LICENSES & CREDENTIALS',
  certificatesTitle: 'CERTIFICATES',
  certificatesDescription:
    'Validation of technical proficiency across web engineering, frontend frameworks, and backend architecture.',
  educationLabel: 'ACADEMIC BACKGROUND',
  educationTitle: 'EDUCATION',
  educationDescription:
    'Formal technical education and project milestones throughout software development studies.',
  contactLabel: 'GET IN TOUCH',
  contactTitle: 'CONTACT',
  footerNote: '© 2026 DHANIS. ALL RIGHTS RESERVED.',
} as const;
