export interface SkillItem {
  id: string;
  name: string;
  category: 'Programming' | 'Web Technologies' | 'Project Technologies';
  note: string;
  context: string;
}

export interface SoftSkillItem {
  id: string;
  name: string;
  summary: string;
}

export interface InterestItem {
  id: string;
  label: string;
  description: string;
  relatedSection: 'skills' | 'projects' | 'about';
}

export interface RiskEntry {
  id: string;
  title: string;
  probability: 'High' | 'Medium';
  impact: 'Critical' | 'High';
  mitigation: string;
  contingency: string;
}

export const PROFILE = {
  fullName: 'Sabasu Laxmi Gnana Samhitha',
  shortName: 'Sabasu Samhitha',
  title: 'Computer Science and Engineering Student',
  college: 'BVRIT Hyderabad College of Engineering for Women',
  degree: 'Bachelor of Technology (B.Tech)',
  branch: 'Computer Science and Engineering',
  currentYear: '2nd Year',
  expectedGraduation: '2029',
  firstYearCgpa: '7.60/10',
  location: 'Hyderabad, Telangana, India',
  email: 'sabasusamhitha@gmail.com',
  phone: '9000515237',
  githubUrl: 'https://github.com/sabasusamhitha-lang',
  linkedinUrl: 'https://www.linkedin.com/in/laxmi-gnana-samhitha-sabasu-2a76103a4/',
  heroIntro:
    "I'm a Computer Science and Engineering undergraduate at BVRIT Hyderabad College of Engineering for Women. I'm interested in software development, web technologies, and problem-solving. I enjoy learning new technologies and building practical projects that help solve real-world problems.",
  contactIntro:
    "I'm always interested in learning, collaborating, and exploring opportunities to grow as a developer. Feel free to connect with me!",
};

export const ABOUT_CONTENT = {
  lead:
    'I am currently pursuing a Bachelor of Technology (B.Tech) in Computer Science and Engineering at BVRIT Hyderabad College of Engineering for Women, where I am in my 2nd year of study.',
  paragraphs: [
    'My interest in computer science stems from curiosity about how software systems are structured and how thoughtful engineering turns everyday challenges into usable tools. As I build my academic foundation, I actively explore web technologies and software development concepts through hands-on practice.',
    'Working on student-oriented and problem-solving projects—such as StudyLedger for academic task planning and a Software Risk Management Plan for an SOS Emergency Management System—has helped me connect classroom fundamentals with practical planning, UI design, and structured problem analysis.',
    'My immediate goal is to strengthen my core programming skills, deepen my understanding of modern web development, and collaborate on meaningful software projects that sharpen my engineering judgment.',
  ],
  highlights: [
    {
      label: 'Academic Foundation',
      value: 'B.Tech CSE · 2nd Year',
      detail: 'BVRIT Hyderabad College of Engineering for Women (Class of 2029)',
    },
    {
      label: 'Practical Learning',
      value: 'Projects & Planning',
      detail: 'Building web tools and documenting structured software risk plans',
    },
    {
      label: 'Current Base',
      value: 'Hyderabad, Telangana',
      detail: 'Open to collaborative student projects and hackathons',
    },
  ],
};

export const EDUCATION_MILESTONES = [
  {
    period: '2025 – 2026',
    stage: 'First Year Completed',
    summary:
      'Completed foundational engineering and computer science coursework with a First-Year CGPA of 7.60/10.',
    status: 'Completed',
  },
  {
    period: '2026 – Present',
    stage: 'Second Year (Current)',
    summary:
      'Expanding core Computer Science knowledge while exploring Java programming, web technologies, and practical software projects.',
    status: 'In Progress',
  },
  {
    period: 'Expected 2029',
    stage: 'B.Tech Graduation',
    summary:
      'Bachelor of Technology in Computer Science and Engineering from BVRIT Hyderabad College of Engineering for Women.',
    status: 'Upcoming',
  },
];

export const TECHNICAL_SKILLS: SkillItem[] = [
  {
    id: 'java',
    name: 'Java',
    category: 'Programming',
    note: 'Beginner',
    context: 'Foundational object-oriented programming and problem-solving practice.',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Web Technologies',
    note: 'Semantic Markup',
    context: 'Structuring accessible, clean web pages and application layouts.',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Web Technologies',
    note: 'Styling & Layout',
    context: 'Responsive styling, modern layouts, and visual presentation for the web.',
  },
  {
    id: 'react',
    name: 'React',
    category: 'Project Technologies',
    note: 'Used in StudyLedger',
    context: 'Applied in building the interactive student task planner interface.',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Project Technologies',
    note: 'Used in StudyLedger',
    context: 'Used for typed state and component structures within StudyLedger.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Project Technologies',
    note: 'Used in StudyLedger',
    context: 'Core scripting logic powering interactive filtering, timers, and task controls.',
  },
];

export const SOFT_SKILLS: SoftSkillItem[] = [
  {
    id: 'teamwork',
    name: 'Teamwork',
    summary:
      'Collaborating smoothly with peers to divide responsibilities, review ideas, and reach shared academic project goals.',
  },
  {
    id: 'communication',
    name: 'Communication',
    summary:
      'Expressing technical concepts, project documentation, and design plans clearly in group discussions and reports.',
  },
  {
    id: 'problem-solving',
    name: 'Problem-solving',
    summary:
      'Breaking down real-world challenges into clear requirements, edge cases, and structured step-by-step solutions.',
  },
];

export const AREAS_OF_INTEREST: InterestItem[] = [
  {
    id: 'software-dev',
    label: 'Software Development',
    description: 'Designing structured, reliable software systems from fundamentals.',
    relatedSection: 'projects',
  },
  {
    id: 'web-dev',
    label: 'Web Development',
    description: 'Building clean, responsive, and user-centered web applications.',
    relatedSection: 'projects',
  },
  {
    id: 'hackathons',
    label: 'Hackathons',
    description: 'Rapid prototyping and creative teamwork under real-world prompts.',
    relatedSection: 'about',
  },
  {
    id: 'collab-projects',
    label: 'Collaborative Projects',
    description: 'Learning alongside peers through shared repositories and peer feedback.',
    relatedSection: 'skills',
  },
  {
    id: 'learning-tech',
    label: 'Learning New Technologies',
    description: 'Continuously exploring tools and concepts beyond classroom syllabi.',
    relatedSection: 'skills',
  },
];

export const STUDY_LEDGER_PROJECT = {
  number: '01',
  name: 'StudyLedger – Student Task Planner',
  category: 'Student Productivity / Web Application',
  description:
    'StudyLedger is a student productivity and task management web application designed to help students organize academic activities, manage deadlines, track study sessions, and improve their productivity.',
  features: [
    'Dashboard to view academic activities and progress.',
    'Create, edit, delete, and organize tasks.',
    'Filter tasks by status, subject, priority, and type.',
    'Calendar to manage and track upcoming deadlines.',
    'Study timer for focused study sessions.',
    'Preferences to customize the application experience.',
    'Pending, completed, and overdue task tracking.',
    '12-hour AM/PM deadline selection.',
  ],
  technologies: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  githubUrl: 'https://github.com/25wh1a0527-boop/studyledger',
};

export const SOS_RISK_PROJECT = {
  number: '02',
  name: 'SOS Emergency Management System',
  category: 'Software Risk Management / Academic Project',
  deliverable: 'Software Risk Management Plan',
  description:
    'Prepared a Software Risk Management Plan for an SOS Emergency Management System. The project focuses on identifying, analyzing, and mitigating technical, operational, and project-related risks to support reliable emergency alert delivery, accurate location tracking, data security, and uninterrupted emergency response.',
  keyAreas: [
    'SOS alert delivery failure',
    'Inaccurate GPS location tracking',
    'Data privacy and security',
    'Emergency services integration failure',
    'False or accidental alarms',
    'Offline and low-battery operation',
    'Risk identification and assessment',
    'Risk mitigation strategies',
    'Monitoring and contingency planning',
  ],
  majorRisks: [
    {
      id: 'alert-delivery',
      title: 'SOS Alert Delivery Failure',
      probability: 'Medium',
      impact: 'Critical',
      mitigation:
        'Multi-channel alert dispatch (push, SMS fallback, automated retry queue) with delivery acknowledgments.',
      contingency:
        'Switch automatically to low-bandwidth SMS dispatch if primary network requests fail.',
    },
    {
      id: 'gps-accuracy',
      title: 'Inaccurate GPS Location Tracking',
      probability: 'Medium',
      impact: 'Critical',
      mitigation:
        'Combine GPS coordinates with Wi-Fi and cell-tower triangulation plus timestamped last-known location.',
      contingency:
        'Transmit most recent verified coordinates with confidence radius and allow manual landmark confirmation.',
    },
    {
      id: 'data-privacy',
      title: 'Data Privacy & Security',
      probability: 'Medium',
      impact: 'Critical',
      mitigation:
        'End-to-end encrypted transmission, strict role-based access to location logs, and minimal data retention.',
      contingency:
        'Revoke compromised tokens immediately and isolate affected endpoints while auditing access logs.',
    },
    {
      id: 'services-integration',
      title: 'Emergency Services Integration Failure',
      probability: 'Medium',
      impact: 'High',
      mitigation:
        'Standardized API adapters, heartbeat health checks, and pre-verified dispatch routing rules.',
      contingency:
        'Route alerts to backup regional contacts and pre-configured emergency guardians simultaneously.',
    },
    {
      id: 'false-alarms',
      title: 'False or Accidental Alarms',
      probability: 'High',
      impact: 'High',
      mitigation:
        'Intentional trigger pattern (hold-to-send or brief countdown window) with quick PIN-verified cancellation.',
      contingency:
        'Send automated cancellation notice to responders and log accidental trigger metrics for UX refinement.',
    },
    {
      id: 'offline-battery',
      title: 'Offline & Low-Battery Operation',
      probability: 'High',
      impact: 'Critical',
      mitigation:
        'Lightweight background footprint, cached local emergency contacts, and SMS/offline queue synchronization.',
      contingency:
        'Broadcast compressed emergency payload immediately upon minimal signal recovery or battery threshold alert.',
    },
  ] as RiskEntry[],
};
