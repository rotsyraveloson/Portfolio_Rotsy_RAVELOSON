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
  resumeUrl: '/cv/cv_Rotsy_RAVELOSON.pdf',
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
    portraitPlaceholder: 'Photo of Rotsy',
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
      role: 'Web Developer & Project Manager',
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
      role: 'Full-Stack Web Developer Intern, Information Systems Department',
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
      period: '2024 – Present',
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
        'Led the development of an e-learning platform bringing together learning management, multimedia courses, assessments, subscriptions, payments and AI-powered support.',
      context:
        'NS Languages wanted to digitize its training offering and provide an accessible online learning environment.',
      need:
        'Centralize the management of learners, teachers, courses and registrations while digitizing learning progress tracking and payments. The goal was to offer a flexible learning experience accessible remotely.',
      role:
        'IT Project Manager: led the project, gathered and documented requirements, defined features, coordinated design and development, structured user journeys and tracked technical delivery.',
      solution:
        'Developed an e-learning platform with video, audio and PDF course content; learner and teacher spaces; instructor selection for each session; support sessions via WhatsApp twice a week; subscriptions and payments; and an AI-powered support chatbot.',
      technologies: [
        'PHP',
        'Symfony',
        'Doctrine ORM',
        'Twig',
        'JavaScript',
        'HTML5',
        'CSS3',
        'MySQL',
        'REST API',
        'Composer',
        'Git',
        'GitHub',
        'Postman',
        'AI integration',
        'Payment service integration'
      ],
      outcome:
        'Contributed to the school’s digital transformation and the evolution of its training model. The institution’s revenue doubled during the project period, from February to September 2026.'
    },
    {
      slug: 'orchestration-processus',
      title: 'Business process orchestration platform',
      categories: ['analysis', 'development'],
      summary:
        'Designed and developed an intelligent platform for modelling, executing, orchestrating and monitoring business processes.',
      context:
        'Project carried out within Orange Madagascar’s Information Systems Department as part of my final-year internship.',
      need:
        'Provide a centralized environment to model business processes, orchestrate their execution and track process instances. The project also aimed to improve activity visibility, make anomalies easier to detect and anticipate delays through intelligent data analysis.',
      role:
        'Software Development Intern: analyzed requirements, modelled processes with BPMN, contributed to technical design, developed backend and frontend features, integrated the process execution engine, monitored instances and explored predictive machine-learning features.',
      solution:
        'Developed a BPM platform integrating BPMN workflow modelling and execution, process instance management and tracking, a Kafka event system, a monitoring dashboard and intelligent analytics. The AI component explored anomaly detection with Isolation Forest and delay prediction using machine-learning models.',
      technologies: [
        'Java 17',
        'Quarkus 2.16.12.Final',
        'Kogito 1.44.1.Final',
        'Angular 21',
        'TypeScript',
        'Apache Kafka',
        'PostgreSQL',
        'Python',
        'FastAPI',
        'Scikit-learn',
        'Isolation Forest',
        'Random Forest',
        'BPMN',
        'REST API',
        'Docker',
        'Maven',
        'Git'
      ],
      outcome:
        'Designed and built a platform prototype bringing together BPMN modelling, orchestration, monitoring and the exploration of predictive capabilities. The project formed the basis of my Bachelor’s thesis in Computer Science.'
    },
    {
      slug: 'lavanty-marketplace',
      title: 'Lavanty.online — digital marketplace',
      categories: ['management', 'analysis'],
      summary:
        'Co-designed and developed an online auction marketplace, combining product strategy, user experience, web architecture and payment solutions.',
      context:
        'Lavanty.online is a co-founded digital marketplace that aims to make it easier for sellers and buyers to connect through online auctions.',
      need:
        'Create an e-commerce platform where sellers can list items and buyers can take part in online auctions. The solution needed to structure interactions between users, handle transactions and provide a seamless bidding experience.',
      role:
        'Co-founder and Chief Operating Officer: shaped operations, defined objectives, coordinated teams, organized processes and tracked performance indicators. Also contributed to UX/UI design, platform development, payment integration and deployment.',
      solution:
        'Developed a marketplace with buyer and seller spaces, listing creation and management, online auctions, automatic bidding, auction extensions based on defined rules, an internal credit system called Krédi and payment solutions, including exploration of MVola integration.',
      technologies: [
        'JavaScript',
        'Node.js',
        'React',
        'HTML5',
        'CSS3',
        'REST API',
        'npm',
        'Git',
        'Payment solution integration'
      ],
      outcome:
        'Contributed to the design, development and operational structuring of a marketplace product, from the initial vision through the delivery of its features and transaction mechanisms.'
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
    outcome: 'Outcome'
  }
};
