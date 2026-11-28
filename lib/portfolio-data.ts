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
    title: 'Customer Clustering Model',
    context: 'Amret MFI',
    year: '2023 — 2026',
    problem: 'The business needed a clearer picture of its customers to tailor products and outreach.',
    approach:
      'Built the data model, analysed customer data, and applied K-means clustering to generate customer profiles.',
    impact: [
      { value: 'K-means', label: 'Clustering model' },
      { value: 'Profiles', label: 'Customer segments' },
    ],
    tags: ['Python', 'SQL', 'K-means'],
  },
  {
    title: 'Credit risk automation',
    context: 'Amret MFI',
    year: '2023 — 2026',
    problem: 'Credit risk models had to be processed and finalised by hand every quarter.',
    approach:
      'Automated Probability of Default (PD), Loss Given Default (LGD), and MEV bivariate model processing in KNIME Analytics.',
    impact: [
      { value: 'PD · LGD', label: 'Models automated' },
      { value: 'Quarterly', label: 'PD finalisation' },
    ],
    tags: ['KNIME', 'Credit Risk', 'Automation'],
  },
  {
    title: 'Resume Ranking System',
    context: 'CADT',
    year: '2023',
    problem: 'Screening resumes against job requirements by hand is slow and inconsistent.',
    approach:
      'Researched a system that ranks resumes against job requirements, comparing TF-IDF, GloVe, FastText, and BERT.',
    impact: [
      { value: '4', label: 'NLP techniques compared' },
      { value: 'BERT', label: 'Transformer model' },
    ],
    tags: ['Python', 'NLP', 'BERT'],
  },
]

export type Achievement = {
  year: string
  title: string
  issuer: string
  description: string
  category: 'Education' | 'Certification'
  /** Certificate provider, used for filtering */
  provider?: 'KNIME' | 'Coursera' | 'DataCamp'
}

export const achievements: Achievement[] = [
  {
    year: '2026',
    title: 'Joining Data in SQL',
    issuer: 'DataCamp · Mar 2026 · 4 hrs',
    description: '',
    category: 'Certification',
    provider: 'DataCamp',
  },
  {
    year: '2025',
    title: 'Understanding Data Engineering',
    issuer: 'DataCamp · Mar 2025 · 2 hrs',
    description: '',
    category: 'Certification',
    provider: 'DataCamp',
  },
  {
    year: '2024',
    title: 'Machine Learning in KNIME Analytics Platform',
    issuer: 'KNIME · Issued Jul 2024',
    description: '',
    category: 'Certification',
    provider: 'KNIME',
  },
  {
    year: '2024',
    title: 'Proficiency in KNIME Software for Collaboration and Productionization',
    issuer: 'KNIME · Issued Jul 2024',
    description: '',
    category: 'Certification',
    provider: 'KNIME',
  },
  {
    year: '2024',
    title: 'Advanced Proficiency in KNIME Analytics Platform',
    issuer: 'KNIME · Issued Jul 2024',
    description: '',
    category: 'Certification',
    provider: 'KNIME',
  },
  {
    year: '2024',
    title: 'Basic Proficiency in KNIME Analytics Platform',
    issuer: 'KNIME · Issued May 2024',
    description: '',
    category: 'Certification',
    provider: 'KNIME',
  },
  {
    year: '2024',
    title: 'Data Visualization with Power BI: Storytelling with Data',
    issuer: 'Coursera · Jan 2024',
    description: '',
    category: 'Certification',
    provider: 'Coursera',
  },
  {
    year: '2024',
    title: 'Database Design with SQL Server Management Studio (SSMS)',
    issuer: 'Coursera · Jan 2024',
    description: '',
    category: 'Certification',
    provider: 'Coursera',
  },
  {
    year: '2023',
    title: 'Getting Started with Power BI Desktop',
    issuer: 'Coursera · Oct 2023',
    description: '',
    category: 'Certification',
    provider: 'Coursera',
  },
  {
    year: '2023',
    title: 'Bachelor of Engineering in Computer Science',
    issuer: 'Institute of Technology of Cambodia · Jul 2023',
    description: '',
    category: 'Education',
  },
  {
    year: '2023',
    title: 'Data Science Foundations: Tools, Careers & Real-World Applications',
    issuer: 'IBM · Coursera · Mar 2023',
    description: '',
    category: 'Certification',
    provider: 'Coursera',
  },
  {
    year: '2022',
    title: 'Application and Web Development Professional Course',
    issuer: 'TUX Global Institute · Sep 2022',
    description: '',
    category: 'Education',
  },
]
