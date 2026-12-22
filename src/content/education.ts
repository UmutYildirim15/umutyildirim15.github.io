export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  city: string;
  country: string;
  period: string;
  depthYear: number;
  details: string[];
  thesisTitle?: string;
  thesisHref?: string;
}

export const educationItems: EducationItem[] = [
  {
    id: 'unimib-msc',
    institution: 'University of Milano-Bicocca',
    degree: 'MSc in Artificial Intelligence',
    city: 'Milan',
    country: 'Italy',
    period: '09/2024 – 09/2026',
    depthYear: 2026,
    thesisTitle:
      'Real-Time Pedestrian Detection and Monocular Distance Estimation for ADAS (CNN vs. Vision Transformers)',
    thesisHref: '/thesis',
    details: [
      'Designed SGDA-Net, raising speed from a 6.72 FPS baseline to 45 FPS on 2x T4 GPUs at comparable accuracy (about 0.83 mIoU).',
    ],
  },
  {
    id: 'tedu-bsc',
    institution: 'TED University',
    degree: 'BSc in Computer Engineering',
    city: 'Ankara',
    country: 'Turkey',
    period: '09/2019 – 02/2024',
    depthYear: 2023,
    details: [
      'GPA: 3.41/4.00.',
      'Secondary Field in Economics, GPA: 3.65/4.00.',
    ],
  },
];
