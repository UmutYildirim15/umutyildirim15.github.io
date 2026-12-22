export interface SkillGroup {
  id: string;
  title: string;
  usedFor: string;
  items: string[];
  depthYear: number;
}

export interface HumanLanguage {
  language: string;
  level: string;
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'ml-ai',
    title: 'ML, Computer Vision & AI',
    usedFor: 'MSc thesis (SGDA-Net), air combat simulation prediction, KAAN digital twin research, and face recognition.',
    items: [
      'Deep learning',
      'Computer vision',
      'Vision Transformers',
      'SegFormer',
      'CNN',
      'GANs',
      'NLP',
      'LLM',
      'Agentic AI',
      'PyTorch',
      'OpenCV',
      'Real-time inference',
    ],
    depthYear: 2026,
  },
  {
    id: 'data-signal',
    title: 'Data & Signal Processing',
    usedFor: 'Voice signal quality analysis at SMARTI CO and simulation outcome visualization at HAVELSAN.',
    items: ['Data and signal processing', 'Pandas', 'NumPy', 'Matplotlib', 'Librosa'],
    depthYear: 2024,
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    usedFor: 'Helicopter parts tracking at TAI, leave management at DZD, AI Career Assistant backend, and Gamestore.',
    items: [
      'ASP.NET Core',
      '.NET Core',
      'FastAPI',
      'Entity Framework',
      'MVC',
      'Layered architecture',
      'Auth',
      'JWT',
      'Cookies',
    ],
    depthYear: 2025,
  },
  {
    id: 'frontend-mobile',
    title: 'Frontend, Mobile & 3D',
    usedFor: 'Shipped mobile apps (PersonaAI, GiftAI), Cluck Rush 3D PWA, TAI web tools, and SMARTI CO desktop utility.',
    items: ['React', 'Expo', 'Three.js', 'PWA', 'PyQt5', 'Unity 3D'],
    depthYear: 2025,
  },
  {
    id: 'databases',
    title: 'Databases & Persistence',
    usedFor: 'Relational and document data layers across enterprise apps, mobile apps, and real-time game leaderboards.',
    items: ['MSSQL', 'PostgreSQL', 'MongoDB', 'Firebase', 'Supabase'],
    depthYear: 2025,
  },
  {
    id: 'languages-devops',
    title: 'Languages, Cloud & Testing',
    usedFor: 'Core programming languages, deployment pipelines, Linux environments, and automated test suites.',
    items: [
      'Python',
      'C#',
      'Java',
      'JavaScript',
      'TypeScript',
      'SQL',
      'VBA',
      'Docker',
      'Git',
      'GitHub',
      'Linux',
      'Google Cloud',
      'Cloudflare Workers',
      'xUnit',
      'Moq',
    ],
    depthYear: 2025,
  },
];

export const humanLanguages: HumanLanguage[] = [
  { language: 'English', level: 'C1 (IELTS Academic 7.0)' },
  { language: 'Italian', level: 'A2' },
];
