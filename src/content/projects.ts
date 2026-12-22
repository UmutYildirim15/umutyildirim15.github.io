export type ProjectAnimKind =
  | 'career'
  | 'persona'
  | 'gift'
  | 'cluck'
  | 'gamestore'
  | 'face';

export interface ProjectItem {
  id: string;
  name: string;
  summary: string;
  downloads?: string;
  badge?: string;
  stack: string[];
  href: string | null;
  linkLabel?: string;
  animKind: ProjectAnimKind;
  featured: boolean;
  depthYear: number;
}

export interface RoadsideProject {
  id: 'books' | 'voice' | 'trading';
  exitCode: string;
  name: string;
  summary: string;
  tags: string[];
  depthYear: number;
}

export const featuredProjects: ProjectItem[] = [
  {
    id: 'ai-career-assistant',
    name: 'AI Career Assistant',
    downloads: '800+ downloads',
    summary: 'Browser extension with a FastAPI backend.',
    stack: ['Browser Extension', 'FastAPI', 'Python'],
    href: 'https://chromewebstore.google.com/detail/ai-career-assistant/hhmlllccjkclmhnmpoapeomkckolgiii',
    linkLabel: 'Chrome Web Store',
    animKind: 'career',
    featured: true,
    depthYear: 2025,
  },
  {
    id: 'persona-ai',
    name: 'PersonaAI',
    downloads: '250+ downloads',
    summary: 'Mobile app built with TypeScript, Expo, Firebase, Google Cloud, and Gemini API.',
    stack: ['TypeScript', 'Expo', 'Firebase', 'Google Cloud', 'Gemini API'],
    href: 'https://play.google.com/store/apps/details?id=com.persona.personaai',
    linkLabel: 'Google Play',
    animKind: 'persona',
    featured: true,
    depthYear: 2025,
  },
  {
    id: 'gift-ai',
    name: 'GiftAI',
    downloads: '100+ downloads',
    summary: 'Mobile app built with JavaScript, Expo, Firebase, Google Cloud, and Grok API.',
    stack: ['JavaScript', 'Expo', 'Firebase', 'Google Cloud', 'Grok API'],
    href: 'https://play.google.com/store/apps/details?id=com.gift.giftai',
    linkLabel: 'Google Play',
    animKind: 'gift',
    featured: true,
    depthYear: 2025,
  },
];

export const additionalProjects: ProjectItem[] = [
  {
    id: 'cluck-rush',
    name: 'Cluck Rush',
    badge: '3D PWA',
    summary: '3D endless runner PWA using Three.js, Supabase (PostgreSQL, RLS), and Cloudflare Workers.',
    stack: ['Three.js', 'PWA', 'Supabase', 'PostgreSQL', 'RLS', 'Cloudflare Workers'],
    href: 'https://cluck-rush.umutyildirim.workers.dev',
    linkLabel: 'Play in browser',
    animKind: 'cluck',
    featured: false,
    depthYear: 2025,
  },
  {
    id: 'gamestore',
    name: 'Gamestore',
    badge: 'Full-stack',
    summary:
      'Steam-like web app with .NET Core, React, MSSQL and MongoDB; JWT and cookie-based authentication, authorization, unit tests with xUnit and Moq.',
    stack: ['.NET Core', 'React', 'MSSQL', 'MongoDB', 'JWT', 'xUnit', 'Moq'],
    href: null,
    animKind: 'gamestore',
    featured: false,
    depthYear: 2024,
  },
  {
    id: 'face-recognition-doors',
    name: 'Face recognition for university doors',
    badge: 'Final year project',
    summary: 'Access control system built with PyTorch, OpenCV, Linux, Oracle VM, FRP, and Arduino.',
    stack: ['PyTorch', 'OpenCV', 'Linux', 'Oracle VM', 'FRP', 'Arduino'],
    href: null,
    animKind: 'face',
    featured: false,
    depthYear: 2024,
  },
];

export const roadsideProjects: RoadsideProject[] = [
  {
    id: 'books',
    exitCode: 'STOP A',
    name: 'Deep learning book recommender',
    summary: 'Recommendation system powered by deep learning.',
    tags: ['Deep learning'],
    depthYear: 2023,
  },
  {
    id: 'voice',
    exitCode: 'STOP B',
    name: 'Voice-controlled computer app',
    summary: 'Desktop application controlled through voice commands.',
    tags: [],
    depthYear: 2023,
  },
  {
    id: 'trading',
    exitCode: 'STOP C',
    name: 'RSI/MACD Binance trading bot',
    summary: 'Automated Binance trading bot based on RSI and MACD indicators.',
    tags: ['RSI', 'MACD', 'Binance'],
    depthYear: 2022,
  },
];
