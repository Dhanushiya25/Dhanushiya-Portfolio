export const RESUME_PDF_PATH = '/assets/aistudio/Dhanushiya_P_RESUME_03350e1f.pdf';

export interface ProfileInfo {
  firstName: string;
  fullName: string;
  college: string;
  degree: string;
  department: string;
  currentYear: string;
  batch: string;
  profession: string;
  subtitle: string;
  heroDescription: string;
  aboutDescription: string;
  email: string;
  phone: string;
  location: string;
}

export const PROFILE: ProfileInfo = {
  firstName: 'Dhanushiya',
  fullName: 'Dhanushiya P',
  college: 'Sri Eshwar College of Engineering',
  degree: 'B.E CSE (AI/ML)',
  department: 'Artificial Intelligence and Machine Learning',
  currentYear: 'First Year',
  batch: '2026–2030',
  profession: 'Aspiring AI/ML Engineer',
  subtitle: 'Aspiring AI/ML Engineer | Developer | Tech Enthusiast',
  heroDescription:
    'I am an enthusiastic AI/ML engineering student passionate about building innovative solutions using Artificial Intelligence, Machine Learning, and modern web technologies.',
  aboutDescription:
    'I am a passionate AI/ML engineering student who enjoys learning programming, developing creative projects, and exploring emerging technologies. I aim to become a skilled Machine Learning Engineer and build impactful technology solutions.',
  email: 'dhanushiya.p2026aiml@sece.ac.in',
  phone: '+91 63857 99904',
  location: 'Coimbatore, Tamil Nadu, India',
};

export interface HeroMetric {
  value: string;
  label: string;
  detail: string;
}

export const HERO_METRICS: HeroMetric[] = [
  {
    value: 'Top 30 / 160',
    label: 'SELFE Hackathon',
    detail: '24-hour edition · 2026',
  },
  {
    value: '3rd Prize',
    label: 'Compiler Clash',
    detail: 'C++ coding event · 2026',
  },
  {
    value: '280+',
    label: 'Problems Solved',
    detail: 'SkillRack · CodeChef · LeetCode',
  },
  {
    value: '95.5%',
    label: 'Higher Secondary',
    detail: 'Academic foundation · 2024–2026',
  },
];

export type TimelineCategory = 'Education' | 'Hackathons' | 'Awards';

export interface TimelineEntry {
  id: string;
  year: string;
  title: string;
  organization: string;
  description: string;
  category: TimelineCategory;
}

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'sece-be',
    year: '2026–2030',
    title: 'B.E. Computer Science & Engineering (AI/ML)',
    organization: 'Sri Eshwar College of Engineering',
    description:
      'First-year undergraduate exploring programming fundamentals, data structures, object-oriented design, IoT prototyping, and applied AI/ML.',
    category: 'Education',
  },
  {
    id: 'compiler-clash',
    year: '2026',
    title: '3rd Prize — Compiler Clash',
    organization: 'C++ Competitive Coding Event',
    description:
      'Secured third place solving algorithmic and C++ problem-solving challenges under timed conditions.',
    category: 'Awards',
  },
  {
    id: 'selfe-hackathon',
    year: '2026',
    title: 'SELFE Hackathon (24 Hrs) — Top 30 Finalist',
    organization: 'Advanced from 160 competing teams',
    description:
      'Selected among the top 30 teams out of 160 and collaborated intensively during a 24-hour prototyping sprint.',
    category: 'Hackathons',
  },
  {
    id: 'agentic-ai',
    year: '2026',
    title: 'Agentic AI Hackathon',
    organization: 'Product Space',
    description:
      'Participated and built an AI-based solution exploring agentic workflows and modern intelligent systems.',
    category: 'Hackathons',
  },
  {
    id: 'google-build-night',
    year: '2026',
    title: 'Fund My Crazy Event — Build Night Edition',
    organization: 'Google',
    description:
      'Designed and built a functional prototype overnight in a rapid engineering build sprint.',
    category: 'Hackathons',
  },
  {
    id: 'hsc-schooling',
    year: '2024–2026',
    title: 'Higher Secondary Certificate (95.5%)',
    organization: 'Vigneshwar Vidhya Mandhir Matric Hr. Sec. School',
    description: 'Completed senior secondary studies with distinction in analytical and STEM subjects.',
    category: 'Education',
  },
  {
    id: 'sslc-schooling',
    year: '2023–2024',
    title: 'Secondary School Certificate (96.4%)',
    organization: 'Vigneshwar Vidhya Mandhir Matric Hr. Sec. School',
    description: 'Built a strong academic grounding across mathematics and computer science.',
    category: 'Education',
  },
];

export type ProjectVisualKey = 'poultry' | 'h2s' | 'mineguard';

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  status: string;
  description: string;
  highlights: string[];
  tags: string[];
  accent: 'cyan' | 'purple' | 'pink';
  visualKey: ProjectVisualKey;
  githubUrl: string | null;
  demoUrl: string | null;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'poultry-farm',
    title: 'Poultry Farm Health Monitoring System',
    shortTitle: 'Poultry Farm Health Monitor',
    status: 'Concept & Prototype',
    description:
      'A smart poultry farm management and health monitoring application that tracks bird population, mortality, feed, water, environmental conditions, and health symptoms.',
    highlights: [
      'Centralized tracking for flock count, mortality trends, daily feed intake, and water consumption.',
      'Environmental condition logging to monitor temperature, humidity, and ventilation hygiene.',
      'Symptom observation checklist designed for early health-anomaly awareness and timely care.',
    ],
    tags: ['Python', 'JavaScript', 'IoT Sensors', 'Health Tracking', 'Dashboard UI'],
    accent: 'cyan',
    visualKey: 'poultry',
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'h2s-guard',
    title: 'H₂S-GUARD PRO',
    shortTitle: 'H₂S-GUARD PRO',
    status: 'Safety System Design',
    description:
      'A safety monitoring system designed to identify hazardous gas conditions and provide alerts using sensors and embedded technology.',
    highlights: [
      'Continuous gas-level sensing workflow targeting hazardous hydrogen sulfide exposure.',
      'Threshold-triggered local alerting pipeline using embedded microcontroller logic.',
      'Built for rapid field readability with low-cost, modular sensor hardware.',
    ],
    tags: ['ESP32', 'MQ-136 Sensor', 'Embedded C++', 'Safety Alerts', 'IoT'],
    accent: 'purple',
    visualKey: 'h2s',
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'mineguard-ai',
    title: 'MineGuard AI – Underground Mine Safety Monitoring System',
    shortTitle: 'MineGuard AI',
    status: 'Ongoing Build',
    description:
      'A mine safety monitoring concept integrating worker access monitoring, sensor-based safety alerts, and a real-time dashboard. Built around an affordable, solar-powered IoT node detecting H₂S gas, ground vibrations, obstacles, and unauthorized entry.',
    highlights: [
      'Dual gas verification combining an MQ-136 gas sensor with H₂S chemical detection strips.',
      'Worker access control via RFID MFRC522 paired with ESP32-CAM visual monitoring.',
      'SW-420 vibration, IR obstacle, Hall sensor, and buzzer alerts powered by solar energy.',
    ],
    tags: ['ESP32-CAM', 'RFID MFRC522', 'MQ-136', 'SW-420', 'IR & Hall Sensor', 'Solar Power'],
    accent: 'pink',
    visualKey: 'mineguard',
    githubUrl: null,
    demoUrl: null,
  },
];

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  level: number;
  note: string;
  accent: 'cyan' | 'purple' | 'blue' | 'pink';
}

// Editable placeholder proficiency percentages for easy customization.
export const SKILLS: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    level: 68,
    note: 'Core scripting, logic & AI/ML foundations',
    accent: 'cyan',
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'Programming',
    level: 72,
    note: 'DSA, OOP & Compiler Clash 3rd Prize',
    accent: 'blue',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Frontend',
    level: 78,
    note: 'Semantic structure & accessible markup',
    accent: 'pink',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Frontend',
    level: 70,
    note: 'Responsive layouts, Flexbox, Grid & animation',
    accent: 'purple',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Frontend',
    level: 62,
    note: 'DOM logic, ES6+ & interactive web features',
    accent: 'cyan',
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'Frontend',
    level: 52,
    note: 'Component-driven UI & state hooks (learning)',
    accent: 'blue',
  },
  {
    id: 'aiml',
    name: 'AI/ML Fundamentals',
    category: 'Core Focus',
    level: 48,
    note: 'Core ML concepts, math & agentic prototypes',
    accent: 'purple',
  },
];

export const TOOLKIT_GROUPS = [
  {
    label: 'Hardware & IoT',
    items: ['ESP32', 'ESP32-CAM', 'RFID MFRC522', 'MQ-136', 'SW-420', 'Hall & IR Sensors'],
  },
  {
    label: 'Tools & Platforms',
    items: ['GitHub', 'Arduino IDE', 'VS Code'],
  },
  {
    label: 'Core Concepts',
    items: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'IoT Prototyping', 'Problem Solving'],
  },
];

export interface CodingProfile {
  id: 'linkedin' | 'github' | 'leetcode' | 'skillrack';
  name: string;
  handle: string;
  stat: string;
  description: string;
  url: string;
  accent: 'blue' | 'purple' | 'cyan' | 'pink';
}

export const CODING_PROFILES: CodingProfile[] = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'dhanushiya-p',
    stat: 'Professional Network',
    description: 'Connect for collaborations, hackathon projects, and AI/ML opportunities.',
    url: 'https://www.linkedin.com/in/dhanushiya-p-a0824241b',
    accent: 'blue',
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: '@Dhanushiya25',
    stat: 'Source & Prototypes',
    description: 'Explore repositories, coding experiments, and upcoming IoT & AI/ML builds.',
    url: 'https://github.com/Dhanushiya25',
    accent: 'purple',
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    handle: '@Dhanushiya25',
    stat: '30+ Problems Solved',
    description: 'Consistent practice sharpening algorithmic thinking and interview readiness.',
    url: 'https://leetcode.com/u/Dhanushiya25/',
    accent: 'cyan',
  },
  {
    id: 'skillrack',
    name: 'SkillRack',
    handle: 'Profile #587317',
    stat: '150+ Problems Solved',
    description: 'Daily programming drills strengthening C++, Python, and logical problem solving.',
    url: 'http://www.skillrack.com/profile/587317/f96b6d23e1f0fb92079409adbf1e438b0acd0c9d',
    accent: 'pink',
  },
];

export interface ArticlePlaceholder {
  id: string;
  topic: string;
  status: string;
  title: string;
  description: string;
  plannedOutline: string[];
}

export const PLACEHOLDER_ARTICLES: ArticlePlaceholder[] = [
  {
    id: 'article-aiml-start',
    topic: 'AI / ML Notes',
    status: 'Placeholder · Coming Soon',
    title: 'Starting Out in AI & Machine Learning as a First-Year Engineer',
    description:
      'Reserved space for future notes covering study paths, foundational math, Python tooling, and lessons from early student hackathons.',
    plannedOutline: [
      'Structuring Python and math revision alongside first-year coursework',
      'Key takeaways from participating in Agentic AI & 24-hour hackathons',
      'Recommended beginner resources and small weekend experiments',
    ],
  },
  {
    id: 'article-iot-safety',
    topic: 'Hardware & IoT',
    status: 'Placeholder · Coming Soon',
    title: 'Designing Low-Cost Safety Monitoring Nodes with ESP32 & Sensors',
    description:
      'Draft slot for documenting practical wiring insights, sensor verification, and alerting logic explored in MineGuard AI and H₂S-GUARD PRO.',
    plannedOutline: [
      'Selecting gas, vibration, and obstacle sensors for harsh environments',
      'Pairing RFID MFRC522 access tracking with ESP32-CAM modules',
      'Solar power budgeting considerations for continuous monitoring',
    ],
  },
  {
    id: 'article-cpp-dsa',
    topic: 'Problem Solving',
    status: 'Placeholder · Coming Soon',
    title: 'Building Coding Fluency Across C++, SkillRack, and LeetCode',
    description:
      'Future write-up slot highlighting consistent practice habits, debugging patterns, and preparation tips from Compiler Clash.',
    plannedOutline: [
      'Breaking down timed C++ problems into clean helper functions',
      'Moving from basic syntax drills to core data structure patterns',
      'Tracking weekly problem-solving progress across coding platforms',
    ],
  },
];

export interface SocialLinkItem {
  id: 'linkedin' | 'github' | 'instagram' | 'leetcode' | 'skillrack';
  name: string;
  handle: string;
  url: string;
  accent: string;
}

// Strictly ONLY these five social profiles as requested (no YouTube, no Twitter/X).
export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'dhanushiya-p',
    url: 'https://www.linkedin.com/in/dhanushiya-p-a0824241b',
    accent: 'from-blue-500/70 via-cyan-400/50 to-blue-600/70',
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: '@Dhanushiya25',
    url: 'https://github.com/Dhanushiya25',
    accent: 'from-purple-500/70 via-indigo-400/50 to-fuchsia-500/70',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@dhanushya_parameswaran_2',
    url: 'https://www.instagram.com/dhanushya_parameswaran_2?lqvp=amw1ZnBrenM5bnEx',
    accent: 'from-pink-500/70 via-rose-400/50 to-purple-500/70',
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    handle: '@Dhanushiya25',
    url: 'https://leetcode.com/u/Dhanushiya25/',
    accent: 'from-cyan-400/70 via-blue-500/50 to-teal-400/70',
  },
  {
    id: 'skillrack',
    name: 'SkillRack',
    handle: 'Profile #587317',
    url: 'http://www.skillrack.com/profile/587317/f96b6d23e1f0fb92079409adbf1e438b0acd0c9d',
    accent: 'from-fuchsia-500/70 via-purple-400/50 to-cyan-400/70',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Agentic AI Hackathon',
    issuer: 'Product Space',
    year: '2026',
  },
  {
    title: 'Fund My Crazy Event — Build Night Edition',
    issuer: 'Google',
    year: '2026',
  },
  {
    title: 'SELFE Hackathon (24 Hrs) — Top 30 / 160 Teams',
    issuer: 'Participation Certificate',
    year: '2026',
  },
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'resume', label: 'Resume' },
  { id: 'articles', label: 'Articles' },
  { id: 'coding-profiles', label: 'Coding Profiles' },
  { id: 'contact', label: 'Contact' },
];
