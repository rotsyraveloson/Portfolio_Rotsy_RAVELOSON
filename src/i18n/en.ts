import type { PortfolioContent } from './types';

export const en: PortfolioContent = {
  locale: 'en',
  title: 'Rotsy Evah Raveloson | Web Developer & Digital Project Manager',
  description:
    'Full-stack web developer and digital project manager in Antananarivo, Madagascar. I connect strategy and code to build useful web solutions.',
  name: 'Rotsy Evah Raveloson',
  role: 'Web Developer & Digital Project Manager',
  signature: 'Code meets Strategy.',
  city: 'Antananarivo, Madagascar',
  email: 'rotsyevahraveloson@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rotsyevah',
  github: 'https://github.com/rotsyraveloson',
  resumeUrl: 'TODO',
  tagline:
    'I connect strategy and code. I understand the business, turn needs into clear specifications, then design web solutions that address them.',
  navigation: {
    about: 'About',
    expertise: 'Expertise',
    journey: 'Journey',
    projects: 'Projects',
    contact: 'Contact',
    menu: 'Menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    theme: 'Theme',
    lightTheme: 'Switch to light theme',
    darkTheme: 'Switch to dark theme'
  },
  hero: {
    eyebrow: 'Web development · Business analysis · Digital delivery',
    projectsCta: 'Explore my work',
    contactCta: 'Get in touch',
    resumeCta: 'Download my CV',
    strategy: 'Strategy',
    code: 'Code',
    process: ['Need', 'Analysis', 'Design', 'Delivery'],
    codeLines: [
      'const solution = async (need: BusinessNeed) => {',
      '  const scope = await analyze(need);',
      '  const design = await shape(scope);',
      '  return deliver(build(design));',
      '};'
    ],
    switchHint: 'Switch between the business process and its translation into code.'
  },
  sections: {
    aboutEyebrow: 'Bridging business and technology',
    aboutTitle: 'About',
    aboutHeading: 'Understand the need. Build the response.',
    aboutBody:
      'A digital professional working at the intersection of software development, business analysis and technology project management. I contribute throughout a project lifecycle: needs analysis, design, team coordination, development and deployment. I am particularly interested in process automation, artificial intelligence and digital transformation.',
    portraitPlaceholder: 'Photo of Rotsy — TODO: add your portrait',
    expertiseEyebrow: 'From need to product',
    expertiseTitle: 'Three ways to move a project forward.',
    pillars: [
      {
        title: 'Build',
        description:
          'Design and develop web applications, from backend to interfaces, keeping user needs at the centre.'
      },
      {
        title: 'Analyze',
        description:
          'Gather needs, define requirements and model processes to make solutions clear and actionable.'
      },
      {
        title: 'Deliver',
        description:
          'Coordinate teams and deliverables, connecting business goals with product and technical decisions.'
      }
    ],
    skillsTitle: 'Technical skills',
    skills: [
      {
        group: 'Backend',
        items: [
          'Java (8, 11, 17+)',
          'Spring Boot',
          'Quarkus',
          'PHP',
          'Symfony',
          'Laravel',
          'CodeIgniter',
          'Python',
          'Django',
          'FastAPI',
          'REST APIs',
          'Microservices',
          'OOP'
        ]
      },
      {
        group: 'Frontend',
        items: [
          'Angular',
          'React',
          'Vue.js',
          'JavaScript',
          'TypeScript',
          'HTML5',
          'CSS3',
          'jQuery',
          'Responsive design'
        ]
      },
      {
        group: 'Data & architecture',
        items: [
          'PostgreSQL',
          'MySQL',
          'Oracle',
          'Database modelling',
          'Software architecture',
          'Distributed systems'
        ]
      },
      {
        group: 'DevOps & tools',
        items: [
          'Git',
          'GitHub',
          'GitHub Actions',
          'Docker',
          'Kubernetes',
          'Maven',
          'Kafka',
          'Linux',
          'Shell',
          'Postman',
          'Swagger'
        ]
      },
      {
        group: 'AI & automation',
        items: [
          'AI API integration',
          'Process automation',
          'Intelligent workflows',
          'Foundational machine learning'
        ]
      },
      {
        group: 'Design & productivity',
        items: [
          'Figma',
          'Adobe XD',
          'Photoshop',
          'Cursor',
          'Claude Code',
          'VS Code',
          'WordPress'
        ]
      }
    ],
    functionalSkillsTitle: 'Business & strategy skills',
    functionalSkills: [
      'Business analysis',
      'Requirements gathering',
      'BPM & BPMN',
      'IT project management',
      'Product thinking',
      'Process optimization',
      'Functional and technical specifications',
      'Cross-functional team coordination',
      'Priorities & deliverables',
      'CRM',
      'ERP',
      'Digital transformation'
    ],
    journeyEyebrow: 'Experience & education',
    journeyTitle: 'A career shaped by technology and strategy.',
    experienceTitle: 'Experience',
    educationTitle: 'Education',
    education: [
      {
        degree: 'Master’s 1 in MBDS (Mobility, Big Data & Connected Systems), in progress',
        institution: 'Université Côte d’Azur, France',
        period: 'In progress'
      },
      {
        degree: 'Bachelor’s degree in Computer Science, Web Development & Design',
        institution: 'IT University, Andoharanofotsy',
        period: '2026'
      },
      {
        degree: 'English proficiency certificate, C2 level',
        institution: 'English Teaching Program (ETP)',
        period: '2026'
      }
    ],
    projectsEyebrow: 'Case studies',
    projectsTitle: 'Projects at the intersection of product and technology.',
    projectFilters: {
      all: 'All',
      development: 'Development',
      analysis: 'Analysis',
      management: 'Delivery'
    },
    projectCta: 'View case study',
    projectTodo: 'More details to be added — TODO',
    contactEyebrow: 'Let’s talk about your project',
    contactTitle: 'Have an idea to move forward?',
    contactIntro:
      'Tell me about your needs or project. I’ll get back to you by email.',
    form: {
      name: 'Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
      consent:
        'I agree to have my information used to respond to my enquiry.',
      submit: 'Send message',
      sending: 'Sending…',
      success: 'Thank you — your message has been sent.',
      error:
        'Your message could not be sent. It has been kept in the form; please try again or email me directly.',
      emailFallback: 'Email me instead',
      required: 'This field is required.',
      invalidEmail: 'Please enter a valid email address.',
      consentRequired: 'Your consent is required to send this form.',
      honeypotLabel: 'Leave this field empty'
    }
  },
  experiences: [
    {
      role: 'Business Analyst',
      organization: 'Yas Madagascar',
      period: 'October 2026 – Present',
      bullets: [
        'Analyze business needs and document functional requirements',
        'Evolve and optimize CRM tools and digital solutions',
        'Structure processes and identify automation opportunities',
        'Work across technical and operational teams',
        'Contribute to B2B Selfcare solutions and user experience improvements'
      ]
    },
    {
      role: 'IT Project Manager',
      organization: 'NS Languages',
      period: 'February – September 2026',
      bullets: [
        'Led the development of an online learning platform',
        'Gathered requirements and coordinated design and development',
        'Managed courses, assessments, subscriptions and payments',
        'Delivered interactive learning features and AI assistance',
        'Contributed to the digitalization of the school’s offering; its revenue doubled during this period'
      ]
    },
    {
      role: 'Intern, Information Systems Department',
      organization: 'Orange Madagascar',
      period: 'September 2025 – January 2026',
      bullets: [
        'Contributed to the design of a business process orchestration and monitoring platform',
        'Analyzed and modelled processes using BPMN',
        'Developed backend and frontend features',
        'Executed, monitored and tracked processes',
        'Explored AI approaches to detect anomalies and predict delays'
      ]
    },
    {
      role: 'Co-founder & Chief Operating Officer',
      organization: 'Lavanty.online',
      period: 'Dates to confirm — TODO',
      bullets: [
        'Structured and developed a digital marketplace',
        'Translated the vision into operational objectives',
        'Coordinated teams, internal processes and performance indicators',
        'Contributed to the product, user experience and payment solutions'
      ]
    }
  ],
  projects: [
    {
      slug: 'plateforme-apprentissage',
      title: 'Online learning platform',
      categories: ['management', 'development'],
      summary:
        'Led development of a platform for courses, assessments, subscriptions and payments.',
      context:
        'NS Languages digitalized its offering through an online learning platform.',
      need:
        'TODO — add the publishable initial need without disclosing internal or confidential information.',
      role:
        'Led development, gathered requirements and coordinated design and engineering.',
      solution:
        'The platform brings together course, assessment, subscription and payment management, with interactive learning features and AI assistance.',
      technologies: ['TODO — confirm technologies'],
      outcome:
        'The contribution to digitalizing the school’s offering accompanied a doubling of its revenue during the period.'
    },
    {
      slug: 'orchestration-processus',
      title: 'Business process orchestration platform',
      categories: ['analysis', 'development'],
      summary:
        'Contributed to the design and development of a business process orchestration and monitoring platform.',
      context:
        'Project completed during an internship with Orange Madagascar’s Information Systems Department.',
      need: 'Monitor and track the execution of business processes.',
      role:
        'Analyzed and modelled processes using BPMN; developed backend and frontend features; executed, monitored and tracked processes.',
      solution:
        'Contributed to the platform design and explored AI approaches for anomaly detection and delay prediction.',
      technologies: ['TODO — confirm technologies'],
      outcome: 'TODO — confirm a result that can be shared publicly.'
    },
    {
      slug: 'lavanty-marketplace',
      title: 'Lavanty.online — digital marketplace',
      categories: ['management', 'analysis'],
      summary:
        'Structured and developed a marketplace, from operational planning to product experience.',
      context: 'Digital marketplace co-founded by Rotsy Evah Raveloson.',
      need: 'TODO — add the publishable user need.',
      role:
        'Co-founder and Chief Operating Officer: operational objectives, coordination, processes and performance indicators.',
      solution:
        'Contributed to the product, user experience and payment solutions.',
      technologies: ['TODO — confirm technologies'],
      outcome: 'TODO — confirm a result that can be shared publicly.'
    }
  ],
  footer: {
    privacy: 'Privacy',
    rights: 'All rights reserved.',
    backToTop: 'Back to top'
  },
  privacy: {
    title: 'Privacy | Rotsy Evah Raveloson',
    description: 'How information submitted through the contact form is used.',
    heading: 'Contact form privacy',
    body: [
      'Information submitted through the form (name, email address, subject and message) is used only to handle your enquiry and reply to you.',
      'The form is processed by Web3Forms. Your message is sent only after you give explicit consent. Please consult the service documentation for its data retention and processing practices.',
      'If you have questions about your enquiry, contact me at rotsyevahraveloson@gmail.com.'
    ],
    back: 'Back to home'
  },
  notFound: {
    title: 'Page not found | Rotsy Evah Raveloson',
    description: 'The requested page could not be found.',
    heading: 'This page does not exist.',
    body: 'The link may have changed or the page may no longer be available.',
    back: 'Back to home'
  },
  projectPage: {
    back: 'Back to projects',
    context: 'Context',
    need: 'Need',
    role: 'My role',
    solution: 'Solution',
    technologies: 'Technologies',
    outcome: 'Outcome',
    todo: 'To be confirmed — TODO'
  }
};
