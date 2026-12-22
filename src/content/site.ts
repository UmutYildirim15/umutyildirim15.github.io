export interface ExternalLink {
  label: string;
  href: string;
  kind: 'section' | 'route' | 'external' | 'cv';
  downloadName?: string;
}

export interface ContactItem {
  id: string;
  label: string;
  displayValue: string;
  href: string;
  copyValue: string;
  kind: 'phone' | 'email' | 'external';
}

export interface SiteIdentity {
  name: string;
  line: string;
  based: string;
  workAuthorization: string;
  summary: string;
  url: string;
  cluckRushUrl: string;
  cvPdfPath: string;
  cvDownloadName: string;
  heroLinks: ExternalLink[];
  contactItems: ContactItem[];
}

export const site: SiteIdentity = {
  name: 'Umut Yıldırım',
  line: 'Computer Engineer working on AI and full-stack systems',
  based: 'Milan, Italy / Ankara, Turkey',
  workAuthorization: 'Work authorization in Italy',
  summary:
    'Computer Engineer with graduate studies in Artificial Intelligence and international experience across Turkey, Italy and Japan. Builds full-stack and backend applications (C#, ASP.NET Core, FastAPI, React) and ML/AI and data processing solutions (Python, PyTorch, Pandas).',
  url: 'https://umutyildirim15.github.io',
  cluckRushUrl: 'https://cluck-rush.umutyildirim.workers.dev',
  cvPdfPath: '/Umut_Yildirim_CV.pdf',
  cvDownloadName: 'Umut_Yildirim_CV.pdf',
  heroLinks: [
    { label: 'Work', href: '#thesis', kind: 'section' },
    { label: 'Thesis', href: '/thesis', kind: 'route' },
    {
      label: 'Download CV (PDF)',
      href: '/Umut_Yildirim_CV.pdf',
      kind: 'cv',
      downloadName: 'Umut_Yildirim_CV.pdf',
    },
    { label: 'GitHub', href: 'https://github.com/UmutYildirim15', kind: 'external' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/umutyildirim15', kind: 'external' },
  ],
  contactItems: [
    {
      id: 'phone-it',
      label: 'Phone (Italy)',
      displayValue: '+39 351 355 4262',
      href: 'tel:+393513554262',
      copyValue: '+39 351 355 4262',
      kind: 'phone',
    },
    {
      id: 'phone-tr',
      label: 'Phone (Turkey)',
      displayValue: '+90 543 587 3512',
      href: 'tel:+905435873512',
      copyValue: '+90 543 587 3512',
      kind: 'phone',
    },
    {
      id: 'email-uni',
      label: 'University email',
      displayValue: 'u.yildirim@campus.unimib.it',
      href: 'mailto:u.yildirim@campus.unimib.it',
      copyValue: 'u.yildirim@campus.unimib.it',
      kind: 'email',
    },
    {
      id: 'email-personal',
      label: 'Personal email',
      displayValue: 'umutyildirim15@hotmail.com',
      href: 'mailto:umutyildirim15@hotmail.com',
      copyValue: 'umutyildirim15@hotmail.com',
      kind: 'email',
    },
    {
      id: 'github',
      label: 'GitHub',
      displayValue: 'github.com/UmutYildirim15',
      href: 'https://github.com/UmutYildirim15',
      copyValue: 'https://github.com/UmutYildirim15',
      kind: 'external',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      displayValue: 'linkedin.com/in/umutyildirim15',
      href: 'https://linkedin.com/in/umutyildirim15',
      copyValue: 'https://linkedin.com/in/umutyildirim15',
      kind: 'external',
    },
  ],
};
