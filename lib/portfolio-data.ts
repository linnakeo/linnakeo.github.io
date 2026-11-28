export const profile = {
  name: 'Linna Keo',
  initials: 'LK',
  role: 'Specialist Advanced Analyst and Data Scientist',
  location: 'San Francisco, CA',
  email: 'linnakeo.work@gmail.com',
  availability: 'Open to senior & lead roles',
  headline: 'I turn raw data into clear decisions teams can trust.',
  summary:
    'Data analyst and data scientist with 4+ years of experience delivering data design, dashboards, data reports, and model automation. I turn complex data into clear insights and reliable, automated workflows that help teams make better decisions.',
  stats: [
    { value: '4+', label: 'Years of experience' },
    { value: '3', label: 'Companies' },
    { value: '10+', label: 'Projects delivered' },
    { value: '2', label: 'Colleges' },
  ],
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'Email', href: 'mailto:linnakeo.work@gmail.com' },
  ],
}

export type Workplace = {
  company: string
  role: string
  period: string
  location: string
  type: string
  description: string
  highlights: string[]
  stack: string[]
}

export const workplaces: Workplace[] = [
  {
    company: 'Cellcard',
    role: 'Specialist Data Analytics',
    period: 'May 2026 — Present',
    location: 'Phnom Penh, Cambodia',
    type: 'Full-time',
    description:
      'Turning telecom data into insight for business teams through data design, dashboards, reporting, and automated models.',
    highlights: [
      'Design data models and build dashboards that track key business performance.',
      'Deliver data reports that help teams make faster, better-informed decisions.',
      'Automate recurring analysis and model workflows to save manual effort.',
    ],
    stack: ['SQL', 'Python', 'Power BI', 'Excel'],
  },
  {
    company: 'Amret MFI',
    role: 'Senior Advanced Analyst',
    period: '2023 — 2026',
    location: 'Phnom Penh, Cambodia',
    type: 'Full-time',
    description:
      'Delivered advanced analytics for a microfinance institution, supporting business, credit, and management teams with data.',
    highlights: [
      'Built dashboards and data reports for management and business units.',
      'Developed and automated analytical and data science models.',
      'Partnered with stakeholders to turn business questions into data solutions.',
    ],
    stack: ['SQL', 'Python', 'Power BI', 'Machine Learning'],
  },
  {
    company: 'Cambodia Academy of Digital Technology',
    role: 'Researcher',
    period: '2023',
    location: 'Phnom Penh, Cambodia',
    type: 'Part-time',
    description: 'Part-time research role applying data analysis and data science methods to research projects.',
    highlights: [
      'Collected, cleaned, and analysed data for research projects.',
      'Presented findings through clear reports and visualizations.',
    ],
    stack: ['Python', 'Data Analysis', 'Research'],
  },
  {
    company: 'MAK CIRCLE Co., Ltd.',
    role: 'Python Developer',
    period: '2022',
    location: 'Phnom Penh, Cambodia',
    type: 'Internship',
    description: 'Internship building a Telegram bot application with Python scripts alongside the developer team.',
    highlights: [
      'Built Telegram bot features as Python scripts with the developer team.',
      'Worked with the team on testing, version control, and code review.',
    ],
    stack: ['Python', 'Telegram Bot API', 'Git'],
  },
]

export type SkillGroup = {
  title: string
  description: string
  skills: { name: string; level: number }[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend Engineering',
    description: 'Building fast, accessible interfaces at scale.',
    skills: [
      { name: 'TypeScript', level: 95 },
      { name: 'React & Next.js', level: 95 },
      { name: 'CSS & Tailwind', level: 90 },
      { name: 'Accessibility (WCAG)', level: 85 },
    ],
  },
  {
    title: 'Backend & Data',
    description: 'APIs and data layers that stay dependable.',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'GraphQL & REST', level: 85 },
      { name: 'PostgreSQL', level: 75 },
      { name: 'Cloud (AWS / Vercel)', level: 75 },
    ],
  },
  {
    title: 'Product & Leadership',
    description: 'Turning ambiguity into shipped outcomes.',
    skills: [
      { name: 'Product thinking', level: 90 },
      { name: 'Design systems', level: 90 },
      { name: 'Technical mentoring', level: 85 },
      { name: 'Cross-team delivery', level: 80 },
    ],
  },
]

export const tools = [
  'Figma',
  'Git',
  'Storybook',
  'Playwright',
  'Vitest',
  'Docker',
  'Datadog',
  'Linear',
  'Notion',
  'GitHub Actions',
]

export type Experience = {
  title: string
  context: string
  year: string
  problem: string
  approach: string
  impact: { value: string; label: string }[]
  tags: string[]
}

export const experiences: Experience[] = [
  {
    title: 'Rebuilding digital onboarding',
    context: 'Northwind Financial',
    year: '2024',
    problem:
      'New customers abandoned a 14-step account opening flow, and identity checks often failed silently.',
    approach:
      'Ran research with design, collapsed the flow to 6 adaptive steps, and built resilient retry states for identity verification.',
    impact: [
      { value: '-31%', label: 'Drop-off' },
      { value: '2.4x', label: 'Faster completion' },
    ],
    tags: ['UX Research', 'Next.js', 'Experimentation'],
  },
  {
    title: 'Company-wide design system',
    context: 'Northwind Financial',
    year: '2023',
    problem:
      'Six product teams maintained separate UI kits, creating visual drift and duplicated effort.',
    approach:
      'Partnered with design to define tokens, built an accessible component library, and set up docs plus contribution guidelines.',
    impact: [
      { value: '6', label: 'Teams adopted' },
      { value: '-40%', label: 'UI dev time' },
    ],
    tags: ['Design Systems', 'Storybook', 'Accessibility'],
  },
  {
    title: 'Self-serve dashboard builder',
    context: 'Lumen Analytics',
    year: '2021',
    problem:
      'Customers depended on support staff to create every custom report, creating a long request backlog.',
    approach:
      'Designed a drag-and-drop builder with live previews and a query layer that streams results as they load.',
    impact: [
      { value: '-60%', label: 'Report time' },
      { value: '+22%', label: 'Expansion revenue' },
    ],
    tags: ['Data Viz', 'D3', 'Performance'],
  },
]

export type Achievement = {
  year: string
  title: string
  issuer: string
  description: string
  category: 'Award' | 'Certification' | 'Speaking' | 'Open Source'
}

export const achievements: Achievement[] = [
  {
    year: '2025',
    title: 'Engineering Excellence Award',
    issuer: 'Northwind Financial',
    description: 'Recognized for leading the onboarding rebuild and its measurable business impact.',
    category: 'Award',
  },
  {
    year: '2024',
    title: 'Speaker — Design Systems Conf',
    issuer: 'DSC San Francisco',
    description: 'Talk on scaling accessible component libraries across multiple product teams.',
    category: 'Speaking',
  },
  {
    year: '2023',
    title: 'AWS Certified Developer',
    issuer: 'Amazon Web Services',
    description: 'Associate-level certification for building and deploying cloud applications.',
    category: 'Certification',
  },
  {
    year: '2022',
    title: 'Open source maintainer',
    issuer: 'react-a11y-kit',
    description: 'Maintain an accessibility toolkit with 3k+ stars and 80+ contributors.',
    category: 'Open Source',
  },
  {
    year: '2021',
    title: 'Hackathon winner',
    issuer: 'Lumen Analytics',
    description: 'First place for a natural-language query prototype later shipped to customers.',
    category: 'Award',
  },
  {
    year: '2020',
    title: 'Certified Scrum Professional',
    issuer: 'Scrum Alliance',
    description: 'Advanced certification in agile delivery and team facilitation.',
    category: 'Certification',
  },
]
