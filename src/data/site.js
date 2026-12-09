export const LINKS = {
  github: 'https://github.com/moosairfaan',
  linkedin: 'https://www.linkedin.com/in/moosa-irfaan',
  email: 'moosairfaan03@gmail.com',
  resume: '/resume.pdf',
  instagram: 'https://www.instagram.com/fintechbymoosa/',
  youtube: 'https://www.youtube.com/channel/UCYJPXYzqSi_0q2BedtMCAyg',
}

export const NAV = [
  { label: 'Selected', href: '#selected' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const HERO = {
  name: 'Moosa Irfaan',
  description:
    'Co-founder of Verri Labs. I build models, tools, and products, and publish a small set of videos and posts. M.S. Computer Engineering, NYU.',
  portrait: '/profile.jpg',
  portraitAlt: 'Moosa Irfaan standing at a bar, wearing a light henley',
  links: [
    { label: 'GitHub', href: LINKS.github, external: true },
    { label: 'LinkedIn', href: LINKS.linkedin, external: true },
    { label: 'Resume', href: LINKS.resume, external: true },
    { label: 'Email', href: `mailto:${LINKS.email}` },
    { label: 'Instagram', href: LINKS.instagram, external: true },
    { label: 'YouTube', href: LINKS.youtube, external: true },
  ],
}

export const ABOUT = {
  lead:
    'Co-founder and product lead at Verri Labs, building a university parking platform that identifies registered vehicles with passive UHF RFID. I also publish models, audit tools, and open-source fixes. NYU, New York.',
  cells: [
    { label: 'Where', value: 'New York, NY' },
    {
      label: 'On campus',
      value:
        'Graduate Student Council (Programming Commissioner), Tandon Consulting Club, IEEE, Space Exploration Club, Entrepreneurial Exchange',
    },
  ],
}

export const OFF_CLOCK = [
  {
    id: 'gym',
    title: 'Gym',
    note: 'I train.',
  },
  {
    id: 'reading',
    title: 'Reading',
    note: 'Sci-fi, dystopian, and fantasy.',
  },
]

export { PROJECTS } from './projects'

export const LANES = [
  { id: 'all', label: 'All' },
  { id: 'data', label: 'Models & data' },
  { id: 'tools', label: 'Tools' },
  { id: 'oss', label: 'Open source' },
]

export const EXPERIENCE = [
  {
    role: 'Co-Founder & CEO (Product Lead)',
    company: 'Verri Labs Inc.',
    place: 'New York, NY',
    period: 'June 2026 – Present',
    points: [
      'Founded and led a venture developing a real-time university parking platform. The system identifies registered vehicles at lot entrances with passive UHF RFID permit stickers, fixed readers and antennas, and a connected backend and mobile app.',
      'Lead strategy and the fundraising narrative, present the product to investors and faculty, and develop the pitch deck and business plan with an NYU professor.',
    ],
  },
  {
    role: 'Data Analyst Extern',
    company: 'Truebridge',
    place: 'Remote',
    period: 'Jan 2026 – Mar 2026',
    points: [
      'Performed exploratory data analysis on large public health datasets using Python and SQL.',
      'Built visualizations, dashboards, and analytical reports for technical and non-technical stakeholders.',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'People Time',
    place: 'New York, NY',
    period: 'Jan 2025 – June 2025',
    points: [
      'Developed cross-platform mobile application features using Flutter with backend services in Python and Java.',
      'Improved application load performance by 44% through state management and rendering optimizations.',
    ],
  },
  {
    role: 'Web Developer',
    company: 'Fred Silver & Company',
    place: 'Ronkonkoma, NY',
    period: 'Nov 2024 – Jan 2025',
    points: [
      'Built an internal inventory management platform that automated manual Excel-based workflows for business operations.',
      'Optimized application performance through caching strategies and efficient data processing pipelines.',
    ],
  },
]

export const TECH = [
  {
    label: 'Languages',
    items: [
      'Python',
      'JavaScript',
      'TypeScript',
      'Java',
      'Dart',
      'C++',
      'SQL',
      'HTML/CSS',
    ],
  },
  {
    label: 'Frameworks',
    items: [
      'React',
      'FastAPI',
      'Node.js',
      'Flutter',
      'scikit-learn',
      'XGBoost',
      'Recharts',
    ],
  },
  {
    label: 'Tools',
    items: [
      'Git',
      'GitHub Actions',
      'Vite',
      'Playwright',
      'Redis',
      'PostgreSQL',
      'SQLite',
      'SQLAlchemy',
      'ffmpeg',
      'dnd-kit',
    ],
  },
  {
    label: 'ML / AI',
    items: [
      'Hugging Face Transformers',
      'NLP',
      'Claude API',
      'Model calibration',
      'Real-time inference',
      'MediaPipe',
      'faster-whisper',
    ],
  },
]

export const EDUCATION = [
  {
    school: 'New York University',
    degree: 'M.S. Computer Engineering',
    detail: 'Sept 2026 – Present',
  },
  {
    school: "St. Joseph's University",
    degree: 'B.S. Computer Science & Mathematics',
    detail: 'Sept 2022 – May 2026',
  },
]
