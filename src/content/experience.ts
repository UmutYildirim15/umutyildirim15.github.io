export interface RoadStop {
  id: string;
  city: string;
  country: string;
  markerCode: string;
  role: string;
  organization: string;
  period: string;
  depthYear: number;
  highlights: string[];
  stack: string[];
}

export const roadStops: RoadStop[] = [
  {
    id: 'fukuoka-smarti',
    city: 'Fukuoka',
    country: 'Japan',
    markerCode: 'FUK · 01',
    role: 'AI Engineer Intern',
    organization: 'SMARTI CO',
    period: '09/2024 – 10/2024',
    depthYear: 2024,
    highlights: [
      'Built a PyQt5 desktop application that let the product manager assess the quality of user-collected audio without listening to each file.',
      'Processed and analyzed human voice signals using Python, Librosa, NumPy, and Pandas.',
    ],
    stack: ['Python', 'PyQt5', 'Librosa', 'NumPy', 'Pandas'],
  },
  {
    id: 'ankara-tai',
    city: 'Ankara',
    country: 'Turkey',
    markerCode: 'ANK · 02',
    role: 'Candidate Engineer, Software and R&D',
    organization: 'Turkish Aerospace Industries',
    period: '09/2022 – 02/2024',
    depthYear: 2024,
    highlights: [
      'Built a Jira-style management system (C#, .NET Core, React.js) for industrial and mechanical engineers to track locations, production stages, and requests of unique, high-cost parts in the helicopter factory.',
      'Developed web applications with .NET Core and React.js to improve industrial production efficiency, plus VBA macros to automate Excel data processing.',
      'Researched the digital twin of the KAAN 5th generation fighter jet (including GAN-based systems) and haptics technology.',
    ],
    stack: ['C#', '.NET Core', 'React.js', 'VBA', 'GANs'],
  },
  {
    id: 'ankara-havelsan',
    city: 'Ankara',
    country: 'Turkey',
    markerCode: 'ANK · 03',
    role: 'Software Developer Intern',
    organization: 'HAVELSAN',
    period: '07/2022 – 08/2022',
    depthYear: 2022,
    highlights: [
      'Developed predictive software with Python, PyTorch, and Matplotlib to visualize outcomes in air combat simulations.',
    ],
    stack: ['Python', 'PyTorch', 'Matplotlib'],
  },
  {
    id: 'istanbul-dzd',
    city: 'Istanbul',
    country: 'Turkey',
    markerCode: 'IST · 04',
    role: 'Software Developer Intern',
    organization: 'DZD Technology',
    period: '05/2022 – 07/2022',
    depthYear: 2022,
    highlights: [
      'Contributed to an ASP.NET Core web application for annual leave management, using MVC, layered architecture, MSSQL, and JavaScript.',
    ],
    stack: ['ASP.NET Core', 'MVC', 'MSSQL', 'JavaScript'],
  },
];
