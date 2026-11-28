export const profile = {
  name: 'Linna Keo',
  initials: 'LK',
  role: 'Specialist Advanced Analyst and Data Scientist',
  location: 'San Francisco, CA',
  email: 'linnakeo.work@gmail.com',
  linkedin: 'https://www.linkedin.com/feed/foryou/',
  availability: 'Open to senior & lead roles',
  headline: 'I turn raw data into clear decisions teams can trust.',
  summary:
    'Data analyst and data scientist with 4+ years of experience delivering data design, dashboards, data reports, and model automation. I turn complex data into clear insights and reliable, automated workflows that help teams make better decisions.',
  stats: [
    { value: '4+', label: 'Years of experience' },
    { value: '4', label: 'Companies' },
    { value: '10+', label: 'Projects delivered' },
    { value: '2', label: 'Colleges' },
  ],
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/feed/foryou/' },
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
    role: 'Data Analytics Specialist',
    period: 'May 2026 — Present',
    location: 'Phnom Penh, Cambodia',
    type: 'Full-time',
    description:
      'Support business teams with data, turning telecom data into insight and machine learning models for customer analytics.',
    highlights: [
      'Support business data requirements with analysis that turns data into insight.',
      'Build a daily customer churn dashboard with insights.',
      'Experiment with churn prediction models to identify customers at risk of leaving.',
      'Build a churn prediction model portal with insights.',
      'Schedule data pipelines with Airflow and track model experiments with MLflow.',
    ],
    stack: ['SQL', 'ClickHouse', 'Power BI', 'Superset', 'Excel', 'MLflow', 'Airflow', 'VS Code', 'GitLab'],
  },
  {
    company: 'Amret MFI',
    role: 'Senior Advanced Analyst',
    period: 'Mar 2023 — 2026',
    location: 'Phnom Penh, Cambodia',
    type: 'Full-time',
    description:
      'Built data models, credit risk automation, and monitoring systems for a microfinance institution.',
    highlights: [
      'Customer Clustering Model: K-means clustering to generate customer profiles.',
      'Credit risk automation in KNIME: quarterly PD, LGD, and MEV bivariate models.',
      'Application Scorecard model: data model, criteria, and feature engineering.',
      'Early Warning System and Smart Notification for monitoring loan customers.',
      'Restructure Loan PAR30: loan status models (downgrade, monitoring, upgrade).',
      'Ad-hoc data extraction and EDA to support business decisions.',
    ],
    stack: ['Python', 'SQL', 'KNIME', 'K-means', 'Power BI', 'Excel'],
  },
  {
    company: 'Cambodia Academy of Digital Technology',
    role: 'Researcher',
    period: 'Mar 2023 — Jul 2023',
    location: 'Phnom Penh, Cambodia',
    type: 'Part-time',
    description:
      'Researched a Resume Ranking System that ranks candidate resumes against job requirements using Natural Language Processing.',
    highlights: [
      'Built resume ranking using four NLP techniques: TF-IDF, GloVe, FastText, and BERT.',
      'Compared how each technique matches resumes to job requirements.',
    ],
    stack: ['Python', 'NLP', 'TF-IDF', 'GloVe', 'FastText', 'BERT'],
  },
  {
    company: 'MAK CIRCLE Co., Ltd.',
    role: 'Python Developer',
    period: 'Jul 2022 — Oct 2022',
    location: 'Phnom Penh, Cambodia',
    type: 'Internship',
    description: 'Internship building a Telegram bot application with Python scripts alongside the developer team.',
    highlights: [
      'Built Telegram bot features as Python scripts with the developer team.',
      'Worked with the team on testing, version control, and code review.',
    ],
    stack: ['Python', 'Telegram Bot API', 'Git'],
  },
  {
    company: 'TUX Global Institute',
    role: 'Computer Science — Data Science Project',
    period: 'Dec 2021 — Feb 2022',
    location: 'Phnom Penh, Cambodia',
    type: 'Project',
    description: 'Data science project analysing and visualising a dataset of bank customers.',
    highlights: ['Developed a model to analyse and visualise a dataset of bank customers.'],
    stack: ['Python', 'Data Analysis', 'Data Visualization'],
  },
]

export type SkillGroup = {
  title: string
  description: string
  skills: { name: string; level: number }[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Data Analysis & BI',
    description: 'Clear reports and dashboards from raw data.',
    skills: [
      { name: 'SQL Query', level: 90 },
      { name: 'Advanced Microsoft Excel', level: 90 },
      { name: 'Power BI Report', level: 85 },
      { name: 'Data Analysis', level: 90 },
      { name: 'Exploratory Data Analysis (EDA)', level: 90 },
    ],
  },
  {
    title: 'Data Science & Automation',
    description: 'Models and workflows that run reliably.',
    skills: [
      { name: 'Python Programming', level: 85 },
      { name: 'Machine Learning & NLP', level: 80 },
      { name: 'KNIME Analytics Platform', level: 85 },
      { name: 'Credit Risk Models (PD, LGD, Scorecard)', level: 80 },
      { name: 'Airflow & MLflow', level: 70 },
    ],
  },
  {
    title: 'Soft Skills',
    description: 'How I work with teams and stakeholders.',
    skills: [
      { name: 'Analytical Thinking', level: 90 },
      { name: 'Problem-Solving', level: 90 },
      { name: 'Time Management', level: 85 },
      { name: 'Communication', level: 85 },
      { name: 'Project Leadership', level: 80 },
    ],
  },
]

export const tools = [
  'Python',
  'SQL',
  'ClickHouse',
  'Excel',
  'Power BI',
  'Superset',
  'KNIME',
  'Airflow',
  'MLflow',
  'GitLab',
  'VS Code',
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
