export type Locale = 'en' | 'tr' | 'it';

export type ProjectAnimKind =
  | 'career'
  | 'persona'
  | 'gift'
  | 'cluck'
  | 'gamestore'
  | 'face';

export interface LocalizedRoadStop {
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

export interface LocalizedEducationItem {
  id: string;
  institution: string;
  degree: string;
  city: string;
  country: string;
  period: string;
  depthYear: number;
  logoSrc: string;
  logoAlt: string;
  details: string[];
  thesisLabel?: string;
  thesisTitle?: string;
  thesisCta?: string;
}

export interface LocalizedProjectItem {
  id: string;
  name: string;
  summary: string;
  downloads?: string;
  badge?: string;
  stack: string[];
  href: string | null;
  linkLabel?: string;
  screenshotSrc?: string;
  screenshotAlt?: string;
  screenshotPortrait?: boolean;
  animKind: ProjectAnimKind;
  depthYear: number;
}

export interface LocalizedRoadsideProject {
  id: 'books' | 'voice' | 'trading';
  exitCode: string;
  name: string;
  summary: string;
  tags: string[];
  depthYear: number;
}

export interface LocalizedSkillGroup {
  id: string;
  title: string;
  usedFor: string;
  items: string[];
  depthYear: number;
}

export interface LocalizedContactItem {
  id: string;
  label: string;
  displayValue: string;
  href: string;
  copyValue: string;
  kind: 'phone' | 'email' | 'external';
}

export interface SiteCopy {
  locale: Locale;
  htmlLang: string;
  ogLocale: string;
  meta: {
    homeTitle: string;
    homeDescription: string;
    thesisTitle: string;
    thesisDescription: string;
    jobTitle: string;
  };
  ui: {
    skipToContent: string;
    skipIntro: string;
    navAria: string;
    modeAria: string;
    langAria: string;
    themeToggleToNight: string;
    themeToggleToDay: string;
    themeNightLabel: string;
    themeDayLabel: string;
    depthLegendTitle: string;
    depthNear: string;
    depthFar: string;
    modeAnnouncementPrefix: string;
    copy: string;
    copied: string;
    copyAriaPrefix: string;
    downloadCv: string;
    backToOverview: string;
    openThesisPage: string;
  };
  nav: {
    now: string;
    thesis: string;
    road: string;
    education: string;
    projects: string;
    skills: string;
    contact: string;
  };
  ruler: {
    overview: string;
    now: string;
    thesis: string;
    experience: string;
    education: string;
    projects: string;
    skills: string;
    contact: string;
  };
  hero: {
    based: string;
    workAuthorization: string;
    line: string;
    summary: string;
    ctaWork: string;
    ctaThesis: string;
    viewportTitle: string;
    viewportModePrefix: string;
    viewportHint: string;
    viewportKeys: string;
    canvasAria: string;
    noscriptTitle: string;
    noscriptText: string;
    portraitAlt: string;
  };
  now: {
    kicker: string;
    statusTag: string;
    heading: string;
    bodyBeforeLink: string;
    linkText: string;
    bodyAfterLink: string;
    languagesLabel: string;
    languagesValue: string;
  };
  thesis: {
    kicker: string;
    heading: string;
    subtitle: string;
    institution: string;
    location: string;
    period: string;
    status: string;
    officialTitle: string;
    problemLabel: string;
    problem: string;
    approachLabel: string;
    approachPageHeading: string;
    approach: string;
    architectureHeading: string;
    architectureNote: string;
    resultLabel: string;
    result: string;
    metrics: { label: string; value: string; detail: string }[];
    tags: string[];
    fpsTitle: string;
    fpsPause: string;
    fpsPlay: string;
    fpsReset: string;
    fpsBaselineLabel: string;
    fpsSgdaLabel: string;
    fpsUnit: string;
    fpsMsUnit: string;
    fpsCaption: string;
    splitTitle: string;
    splitHint: string;
    splitCamera: string;
    splitSegmentation: string;
    splitLegend: { road: string; sidewalk: string; pedestrian: string; sign: string };
    splitCaption: string;
    splitAria: string;
    videoTitle: string;
    videoCaption: string;
    videoAria: string;
    pdfButtonLabel: string;
  };
  experience: {
    kicker: string;
    heading: string;
    pathSummary: string;
    pathStops: { city: string; note: string }[];
    stops: LocalizedRoadStop[];
  };
  education: {
    kicker: string;
    heading: string;
    meta: string;
    languagesLabel: string;
    languagesValue: string;
    items: LocalizedEducationItem[];
  };
  projects: {
    kicker: string;
    heading: string;
    moreBuildsHeading: string;
    featured: LocalizedProjectItem[];
    additional: LocalizedProjectItem[];
    offroad: {
      shield: string;
      heading: string;
      sub: string;
      booksHint: string;
      booksSelectedTemplate: string;
      booksShelfAria: string;
      bookAriaPrefix: string;
      voiceHint: string;
      voicePadAria: string;
      tradingHint: string;
      tradingSvgAria: string;
      items: LocalizedRoadsideProject[];
    };
  };
  skills: {
    kicker: string;
    heading: string;
    groups: LocalizedSkillGroup[];
  };
  contact: {
    kicker: string;
    heading: string;
    directChannelsAria: string;
    items: LocalizedContactItem[];
    form: {
      heading: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
      disclaimer: string;
    };
  };
}
