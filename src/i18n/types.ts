export type Locale = 'fr' | 'en';
export type ProjectCategory = 'development' | 'analysis' | 'management';

export interface Experience {
  role: string;
  organization: string;
  period: string;
  bullets: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
}

export interface Project {
  slug: string;
  title: string;
  categories: ProjectCategory[];
  summary: string;
  context: string;
  need: string;
  role: string;
  solution: string;
  technologies: string[];
  outcome: string;
}

export interface PortfolioContent {
  locale: Locale;
  title: string;
  description: string;
  name: string;
  role: string;
  signature: string;
  city: string;
  email: string;
  linkedin: string;
  github: string;
  resumeUrl: string;
  tagline: string;
  navigation: {
    about: string;
    expertise: string;
    journey: string;
    projects: string;
    contact: string;
    menu: string;
    openMenu: string;
    closeMenu: string;
    language: string;
    theme: string;
    lightTheme: string;
    darkTheme: string;
  };
  hero: {
    eyebrow: string;
    projectsCta: string;
    contactCta: string;
    resumeCta: string;
    strategy: string;
    code: string;
    process: string[];
    codeLines: string[];
    switchHint: string;
  };
  sections: {
    aboutEyebrow: string;
    aboutTitle: string;
    aboutHeading: string;
    aboutBody: string;
    portraitPlaceholder: string;
    expertiseEyebrow: string;
    expertiseTitle: string;
    pillars: Array<{ title: string; description: string }>;
    skillsTitle: string;
    skills: Array<{ group: string; items: string[] }>;
    functionalSkillsTitle: string;
    functionalSkills: string[];
    journeyEyebrow: string;
    journeyTitle: string;
    experienceTitle: string;
    educationTitle: string;
    education: Education[];
    projectsEyebrow: string;
    projectsTitle: string;
    projectFilters: Record<'all' | ProjectCategory, string>;
    projectCta: string;
    projectTodo: string;
    contactEyebrow: string;
    contactTitle: string;
    contactIntro: string;
    form: {
      name: string;
      email: string;
      subject: string;
      message: string;
      consent: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
      emailFallback: string;
      required: string;
      invalidEmail: string;
      consentRequired: string;
      honeypotLabel: string;
    };
  };
  experiences: Experience[];
  projects: Project[];
  footer: {
    privacy: string;
    rights: string;
    backToTop: string;
  };
  privacy: {
    title: string;
    description: string;
    heading: string;
    body: string[];
    back: string;
  };
  notFound: {
    title: string;
    description: string;
    heading: string;
    body: string;
    back: string;
  };
  projectPage: {
    back: string;
    context: string;
    need: string;
    role: string;
    solution: string;
    technologies: string;
    outcome: string;
    todo: string;
  };
}
