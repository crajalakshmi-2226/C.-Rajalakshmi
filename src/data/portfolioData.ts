export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  periodOrStage: string;
  scoreLabel: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary?: string;
  highlights?: string[];
  technologies?: string[];
  overallScore?: string;
  scoreNumeric?: number;
  grade?: string;
  distinction?: string;
  deliveryLabel?: string;
  deliveryStatus?: string;
  deliveryHighlight?: string;
}

export type SkillCategoryId =
  | 'Artificial Intelligence'
  | 'Machine Learning'
  | 'Data Science'
  | 'Programming'
  | 'Web Development & Tools';

export interface SkillGroup {
  category: SkillCategoryId;
  summary: string;
  skills: string[];
}

export type ProjectStatus = 'Completed' | 'Currently Developing';

export type ProjectPreviewKind =
  | 'careai'
  | 'hologramicar'
  | 'saferoute'
  | 'arogyakaval'
  | 'gatekeepershield'
  | 'job-analyzer'
  | 'life-ve-buddy'
  | 'affordable-wear'
  | 'auravision';

export interface ProjectItem {
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  status: ProjectStatus;
  tags: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  previewKind: ProjectPreviewKind;
  highlights: string[];
}

export type CertificationGroup =
  | 'Recognitions'
  | 'Microsoft'
  | 'IBM SkillsBuild'
  | 'HP LIFE'
  | 'Industry & Labs';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  group: CertificationGroup;
  focus: string;
  note?: string;
}

export interface EventItem {
  id: string;
  title: string;
  venue: string;
  category: string;
}

export interface LanguageItem {
  language: string;
  proficiency: string;
}

export const PROFILE = {
  name: 'C. Rajalakshmi',
  eyebrow: 'AI & Data Science Student',
  roles: [
    'AI Developer',
    'Generative AI Enthusiast',
    'Full-Stack Developer',
  ],
  headline: 'Building Intelligence. Creating Impact.',
  supportingText:
    'Transforming ideas into intelligent digital experiences through Artificial Intelligence, Machine Learning and modern web technologies.',
  photoUrl: '/assets/aistudio/file_00000000cd288211a92c7ae70d8a3679_aa1d582d.png',
  resumeUrl: '/assets/aistudio/latest_resume_226a599d.pdf',
  email: 'c.rajalakshmi12259@gmail.com',
  location: 'Tenkasi, Tamil Nadu, India',
  githubUrl: 'https://github.com/crajalakshmi-2226',
  linkedinUrl: 'https://linkedin.com/in/c-rajalakshmi-7ba9a939a',
  aboutParagraphs: [
    'I am C. Rajalakshmi, a second-year B.Tech Artificial Intelligence and Data Science student at Thamirabharani Engineering College, Tirunelveli.',
    'I have hands-on experience building and deploying AI-enabled web applications.',
    'My interests include Generative AI, Agentic AI, Machine Learning, Responsible AI and Data Science.',
    'I enjoy exploring emerging technologies, solving real-world problems and transforming creative ideas into functional applications.',
  ],
};

export const KEY_METRICS = [
  { value: '9', label: 'AI & Web Projects' },
  { value: '35+', label: 'Verified Certifications' },
  { value: '91.52%', label: 'AI Internship Score (A+)' },
  { value: '7.86 / 10', label: 'B.Tech AI & DS CGPA' },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech-aids',
    degree: 'B.Tech — Artificial Intelligence and Data Science',
    institution: 'Thamirabharani Engineering College, Thatchanallur, Tirunelveli',
    periodOrStage: 'Second Year · Third Semester',
    scoreLabel: 'CGPA: 7.86/10',
    highlights: ['No history of arrears', 'Hands-on AI & full-stack application development'],
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Higher Secondary Education',
    periodOrStage: 'Pre-University Milestone',
    scoreLabel: '81.6%',
    highlights: ['Strong foundation in mathematics, computing, and analytical reasoning'],
  },
  {
    id: 'sslc',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Secondary Education',
    periodOrStage: 'Foundational Milestone',
    scoreLabel: '80.8%',
    highlights: ['Consistent academic track record'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'alfido-tech',
    role: 'Artificial Intelligence Intern',
    organization: 'Alfido Tech',
    period: '20 September 2026 – 20 October 2026',
    summary: 'Completed a one-month AI internship focused on practical applied Artificial Intelligence workflows and deliverables.',
    overallScore: '91.52%',
    scoreNumeric: 91.52,
    grade: 'A+',
    distinction: 'Outstanding Performance',
  },
  {
    id: 'affordable-wear',
    role: 'Freelance Full-Stack Web Developer',
    organization: 'AFFORDABLE WEAR – Client Project',
    period: 'Client Delivery',
    highlights: [
      'Independently designed and developed a full-stack e-commerce website.',
      'Handled frontend, backend integration, database and deployment.',
      'Implemented product browsing, cart, UPI payment workflow and order tracking.',
      'Delivered the project successfully, achieving excellent client satisfaction.',
    ],
    technologies: ['Firebase', 'PostgreSQL', 'Vercel', 'Render'],
    deliveryLabel: 'Client Delivery',
    deliveryStatus: 'Delivered',
    deliveryHighlight: 'Excellent Client Satisfaction',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Artificial Intelligence',
    summary: 'Designing responsible, agentic, and generative AI-powered software experiences.',
    skills: [
      'Artificial Intelligence',
      'Generative AI',
      'Agentic AI',
      'Responsible AI',
      'AI Ethics',
    ],
  },
  {
    category: 'Machine Learning',
    summary: 'Building supervised classification pipelines and rigorous evaluation workflows.',
    skills: ['Scikit-learn', 'Classification', 'Model Evaluation'],
  },
  {
    category: 'Data Science',
    summary: 'Extracting actionable insights through exploratory analysis and clear visualization.',
    skills: ['Data Analytics', 'Data Exploration', 'Data Visualization'],
  },
  {
    category: 'Programming',
    summary: 'Writing clean, typed, reliable logic across Python, C, JavaScript, and TypeScript.',
    skills: ['Python', 'C', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'Web Development & Tools',
    summary: 'Shipping responsive, cloud-deployed full-stack web interfaces with modern tooling.',
    skills: [
      'Web Development',
      'Frontend Developer',
      'E-Commerce',
      'HTML5',
      'CSS3',
      'Git',
      'GitHub',
      'VS Code',
      'Vercel',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    slug: 'careai',
    title: 'CareAI',
    subtitle: 'AI-Powered Wellness Assistant',
    description:
      'A wellness assistant that helps users track sleep, water intake, physical activity, nutrition and mood through chat or forms. Provides personalized suggestions, reminders and progress insights.',
    status: 'Completed',
    tags: ['Generative AI', 'Wellness Tracking', 'Conversational UI', 'Vercel'],
    githubUrl: 'https://github.com/crajalakshmi-2226/CareAi',
    liveDemoUrl: 'https://care-ai-kohl.vercel.app/',
    previewKind: 'careai',
    highlights: [
      'Tracks sleep, hydration, physical activity, nutrition, and daily mood',
      'Dual input workflow supporting conversational chat and structured forms',
      'Delivers tailored reminders and personalized progress insights',
    ],
  },
  {
    number: '02',
    slug: 'hologramicar',
    title: 'Hologramicar',
    subtitle: 'Virtual Driving Simulator',
    description:
      'A browser-based virtual driving experience with a 3D hologram-style interface and interactive driving simulation.',
    status: 'Completed',
    tags: ['3D Interface', 'Interactive Simulation', 'TypeScript', 'Vercel'],
    githubUrl: 'https://github.com/crajalakshmi-2226/Hologramicar',
    liveDemoUrl: 'https://hologramicar.vercel.app/',
    previewKind: 'hologramicar',
    highlights: [
      'Real-time browser-based virtual driving simulation controls',
      '3D hologram-inspired cockpit HUD and spatial telemetry layout',
      'Deployed as a responsive interactive web application',
    ],
  },
  {
    number: '03',
    slug: 'saferoute-ai',
    title: 'SafeRoute AI',
    subtitle: 'Accessible & Inclusive Mobility Assistant',
    description:
      'An AI-powered route-planning companion focused on accessible mobility. Combines mapping and AI-assisted accessibility context to support users with different mobility needs.',
    status: 'Completed',
    tags: ['Artificial Intelligence', 'Accessible Mobility', 'Mapping', 'Web App'],
    githubUrl: 'https://github.com/crajalakshmi-2226',
    previewKind: 'saferoute',
    highlights: [
      'Prioritizes inclusive, barrier-aware routing for diverse mobility needs',
      'Integrates interactive mapping with AI-assisted accessibility context',
      'Designed around real-world usability and human-centered navigation',
    ],
  },
  {
    number: '04',
    slug: 'arogyakaval',
    title: 'Arogyakaval',
    subtitle: 'Healthcare & Wellness Assistant',
    description:
      'A bilingual Tamil/English healthcare support application with weather-aware checks, symptom-based guidance, family emergency contact support and emergency calling.',
    status: 'Completed',
    tags: ['Tamil / English Bilingual', 'Healthcare AI', 'Emergency Support', 'Web App'],
    githubUrl: 'https://github.com/crajalakshmi-2226/arogyakaval',
    previewKind: 'arogyakaval',
    highlights: [
      'Seamless Tamil and English bilingual healthcare guidance experience',
      'Weather-aware health advisories and symptom-based triage context',
      'One-tap family emergency contact support and emergency calling',
    ],
  },
  {
    number: '05',
    slug: 'gatekeepershield',
    title: 'GatekeepeRShield',
    subtitle: 'AI Anti-Job Scam Detector',
    description:
      'An AI-powered application designed to identify suspicious job postings and recruitment-related fraud, with responsible AI and ethical considerations.',
    status: 'Completed',
    tags: ['Responsible AI', 'Fraud Detection', 'NLP Analysis', 'Vercel'],
    githubUrl: 'https://github.com/crajalakshmi-2226/Gatekeepershield',
    liveDemoUrl: 'https://gatekeepershield.vercel.app/',
    previewKind: 'gatekeepershield',
    highlights: [
      'Evaluates job vacancy listings for explicit recruitment fraud indicators',
      'Built with Responsible AI and AI Ethics safeguards against false certainty',
      'Surfaces transparent risk factors, positive signals, and actionable guidance',
    ],
  },
  {
    number: '06',
    slug: 'job-description-analyzer',
    title: 'Job Description Analyzer',
    subtitle: 'AI Career Match Analyzer',
    description:
      'An AI-powered tool that compares candidate skills with job requirements, generates match scores, highlights skill gaps and suggests learning and interview-preparation guidance.',
    status: 'Completed',
    tags: ['Career AI', 'Skill Gap Analysis', 'Match Scoring', 'Vercel'],
    githubUrl: 'https://github.com/crajalakshmi-2226/job-scam-analyzing',
    liveDemoUrl: 'https://job-scam-analyzing.vercel.app/',
    previewKind: 'job-analyzer',
    highlights: [
      'Cross-references candidate skill profiles against target job descriptions',
      'Generates structured match scores and pinpoints missing competencies',
      'Provides targeted learning paths and interview-preparation prompts',
    ],
  },
  {
    number: '07',
    slug: 'life-ve-buddy',
    title: 'Life-ve-Buddy',
    subtitle: 'Student Productivity & Wellness Assistant',
    description:
      'A student-focused assistant for reminders, scheduling, routine tracking and productivity support, with automated day-to-day planning features.',
    status: 'Completed',
    tags: ['Student Productivity', 'Automated Planning', 'Routine Tracking', 'JavaScript'],
    githubUrl: 'https://github.com/crajalakshmi-2226/Life-ve-buddy-',
    previewKind: 'life-ve-buddy',
    highlights: [
      'Streamlines academic reminders, schedules, and daily routine tracking',
      'Automated day-to-day planning tailored to student workflows',
      'Balances study consistency with everyday personal wellness',
    ],
  },
  {
    number: '08',
    slug: 'affordable-wear',
    title: 'AFFORDABLE WEAR',
    subtitle: 'Full-Stack E-Commerce Client Project',
    description:
      'Independently designed and developed a full-stack e-commerce website as a freelance client project, covering frontend, backend integration, database, deployment, product browsing, cart, UPI payment workflow and order tracking.',
    status: 'Completed',
    tags: ['Firebase', 'PostgreSQL', 'Vercel', 'Render'],
    liveDemoUrl: 'https://affordable-wears.vercel.app',
    previewKind: 'affordable-wear',
    highlights: [
      'Independently designed and developed a full-stack e-commerce website',
      'Handled frontend, backend integration, database and deployment',
      'Implemented product browsing, cart, UPI payment workflow and order tracking',
      'Delivered the project successfully, achieving excellent client satisfaction',
    ],
  },
  {
    number: '09',
    slug: 'auravision',
    title: 'AuraVision',
    subtitle: 'AI-Powered Safety Monitoring Platform',
    description:
      'Currently developing an AI-enabled safety monitoring platform concept combining visual monitoring, interactive controls and incident-focused alerts.',
    status: 'Currently Developing',
    tags: ['Computer Vision Concept', 'Safety Monitoring', 'Interactive Controls', 'Vercel'],
    githubUrl: 'https://github.com/crajalakshmi-2226/AuraVision',
    liveDemoUrl: 'https://aura-vision-beta.vercel.app/',
    previewKind: 'auravision',
    highlights: [
      'Active development of an AI-enabled visual safety monitoring interface',
      'Combines live monitoring controls with incident-focused alert workflows',
      'Iterative public preview deployed on Vercel',
    ],
  },
];

export const CERTIFICATIONS_SUMMARY =
  '35+ Certificates Across AI, Generative AI, Machine Learning, Data Science and Professional Skills';

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-codesprint-2026',
    title: 'Top 500 Rank — Codesprint 2026',
    issuer: 'Elite Coders',
    group: 'Recognitions',
    note: 'Top 500 Rank among 15,000+ participants in Codesprint 2026! Grateful to Elite Coders for this recognition and wonderful learning experience.',
    focus: 'Top 500 / 15,000+ Participants · Competitive Coding',
  },
  {
    id: 'cert-sidp-2023',
    title: 'School Innovation and Development Project (SIDP) 2023–24',
    issuer: 'Government of Tamil Nadu · In My School Days',
    group: 'Recognitions',
    note: 'Certificate of Appreciation for participating in the School Innovation and Development Project (SIDP) 2023–24, organized by the Government of Tamil Nadu. A small milestone that reminds me where my journey of innovation began.',
    focus: 'Certificate of Appreciation · Innovation Milestone',
  },
  {
    id: 'cert-1',
    title: 'GenAI Powered Data Analytics',
    issuer: 'Tata / Forage',
    group: 'Industry & Labs',
    focus: 'Generative AI · Data Analytics',
  },
  {
    id: 'cert-2',
    title: 'Cyber Job Simulation',
    issuer: 'Deloitte / Forage',
    group: 'Industry & Labs',
    focus: 'Security Simulation · Risk Awareness',
  },
  {
    id: 'cert-3',
    title: 'Ethical Hacking with AI',
    issuer: 'Unstop',
    group: 'Industry & Labs',
    focus: 'AI Security · Ethical Practices',
  },
  {
    id: 'cert-4',
    title: 'AI Tools & Claude Workshop',
    issuer: 'BE10X',
    group: 'Industry & Labs',
    focus: 'Applied AI Workflows',
  },
  {
    id: 'cert-5',
    title: 'Prompt Like an Engineer',
    issuer: 'Cisco Networking Academy',
    group: 'Industry & Labs',
    focus: 'Prompt Engineering',
  },
  {
    id: 'cert-6',
    title: 'Vector Search Fundamentals',
    issuer: 'MongoDB',
    group: 'Industry & Labs',
    focus: 'Embeddings · Vector Retrieval',
  },
  {
    id: 'cert-7',
    title: 'Introduction to Generative AI and Agents',
    issuer: 'Microsoft',
    group: 'Microsoft',
    focus: 'Generative AI · Agentic AI',
  },
  {
    id: 'cert-8',
    title: 'Introduction to AI Concepts',
    issuer: 'Microsoft',
    group: 'Microsoft',
    focus: 'Artificial Intelligence Foundations',
  },
  {
    id: 'cert-9',
    title: 'Getting Started with Generative AI',
    issuer: 'Microsoft',
    group: 'Microsoft',
    focus: 'Generative AI',
  },
  {
    id: 'cert-10',
    title: 'Tooling, MCP, and Agent Execution Environments',
    issuer: 'Microsoft',
    group: 'Microsoft',
    focus: 'Agentic AI · MCP Tooling',
  },
  {
    id: 'cert-11',
    title: 'Foundations in Generative AI',
    issuer: 'IBM SkillsBuild',
    group: 'IBM SkillsBuild',
    focus: 'Generative AI',
  },
  {
    id: 'cert-12',
    title: 'Ethical Considerations for Generative AI',
    issuer: 'IBM SkillsBuild',
    group: 'IBM SkillsBuild',
    focus: 'Responsible AI · AI Ethics',
  },
  {
    id: 'cert-13',
    title: 'Getting Started with Generative AI',
    issuer: 'IBM SkillsBuild',
    group: 'IBM SkillsBuild',
    focus: 'Generative AI',
  },
  {
    id: 'cert-14',
    title: 'Fundamentals of Machine Learning with Scikit-learn',
    issuer: 'Infosys Springboard',
    group: 'Industry & Labs',
    focus: 'Machine Learning · Scikit-learn',
  },
  {
    id: 'cert-15',
    title: 'AI for Beginners',
    issuer: 'HP LIFE',
    group: 'HP LIFE',
    focus: 'Artificial Intelligence',
  },
  {
    id: 'cert-16',
    title: 'Data Science & Analytics',
    issuer: 'HP LIFE',
    group: 'HP LIFE',
    focus: 'Data Science · Data Analytics',
  },
  {
    id: 'cert-17',
    title: 'Presenting Data',
    issuer: 'HP LIFE',
    group: 'HP LIFE',
    focus: 'Data Visualization',
  },
  {
    id: 'cert-18',
    title: 'AI for Business Professionals',
    issuer: 'HP LIFE',
    group: 'HP LIFE',
    focus: 'Applied AI',
  },
  {
    id: 'cert-19',
    title: 'Critical Thinking in the AI Era',
    issuer: 'HP LIFE',
    group: 'HP LIFE',
    focus: 'AI Era Problem Solving',
  },
  {
    id: 'cert-20',
    title: 'Effective Leadership',
    issuer: 'HP LIFE',
    group: 'HP LIFE',
    focus: 'Team Leadership',
  },
  {
    id: 'cert-21',
    title: 'Effective Presentations',
    issuer: 'HP LIFE',
    group: 'HP LIFE',
    focus: 'Communication Skills',
  },
];

export const TECHNICAL_EVENTS: EventItem[] = [
  {
    id: 'event-1',
    title: 'Innovibe',
    venue: 'Sathyabama Institute of Science and Technology, Chennai',
    category: 'Technical Innovation Event',
  },
  {
    id: 'event-2',
    title: 'Hackopoly',
    venue: 'Amrita Vishwa Vidyapeetham',
    category: 'Hackathon Participation',
  },
  {
    id: 'event-3',
    title: 'WCC Launchpad 30',
    venue: 'WeCodeCoders',
    category: 'Developer Launchpad',
  },
  {
    id: 'event-4',
    title: 'Viksitthon',
    venue: 'State-Level 24-Hour Hackathon, KIT, Coimbatore',
    category: '24-Hour State Hackathon',
  },
  {
    id: 'event-5',
    title: 'EvoHacks 2026',
    venue: 'Project Participation',
    category: 'Hackathon Showcase',
  },
  {
    id: 'event-6',
    title: 'Thinkathan 2026',
    venue: 'JP College of Engineering, Tenkasi',
    category: 'Technical Competition',
  },
  {
    id: 'event-7',
    title: 'Technical Symposiums',
    venue: 'Multiple individual technical symposiums',
    category: 'Inter-Collegiate Events',
  },
];

export const LANGUAGES: LanguageItem[] = [
  { language: 'Tamil', proficiency: 'Native' },
  { language: 'English', proficiency: 'Fluent' },
];

export const INTERESTS: string[] = [
  'Artificial Intelligence',
  'Generative AI',
  'Responsible AI',
  'Data Analytics',
  'Web Development',
  'Frontend Developer',
  'E-Commerce',
  'PHP',
  'Emerging Technologies',
  'Self-Learning',
  'Team Leadership',
  'Time Management',
];
