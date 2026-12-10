import type { PortfolioContent } from './types';

export const fr: PortfolioContent = {
  locale: 'fr',
  title: 'Rotsy Evah Raveloson | Développeuse Web & Cheffe de projet digital',
  description:
    'Développeuse web full-stack et cheffe de projet digital à Antananarivo, Madagascar. J’aligne stratégie et code pour concevoir des solutions web utiles.',
  name: 'Rotsy Evah Raveloson',
  role: 'Développeuse Web & Cheffe de projet digital',
  signature: 'Code meets Strategy.',
  city: 'Antananarivo, Madagascar',
  email: 'rotsyevahraveloson@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rotsyevah',
  github: 'https://github.com/rotsyraveloson',
  resumeUrl: 'TODO',
  tagline:
    'J’aligne la stratégie et le code. Je comprends le métier, je traduis les besoins en spécifications claires, puis je conçois des solutions web qui y répondent.',
  navigation: {
    about: 'À propos',
    expertise: 'Expertise',
    journey: 'Parcours',
    projects: 'Projets',
    contact: 'Contact',
    menu: 'Menu',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    language: 'Langue',
    theme: 'Thème',
    lightTheme: 'Activer le thème clair',
    darkTheme: 'Activer le thème sombre'
  },
  hero: {
    eyebrow: 'Développement web · Analyse fonctionnelle · Pilotage digital',
    projectsCta: 'Voir mes projets',
    contactCta: 'Me contacter',
    resumeCta: 'Télécharger mon CV',
    strategy: 'Stratégie',
    code: 'Code',
    process: ['Besoin', 'Analyse', 'Conception', 'Livraison'],
    codeLines: [
      'const solution = async (need: BusinessNeed) => {',
      '  const scope = await analyze(need);',
      '  const design = await shape(scope);',
      '  return deliver(build(design));',
      '};'
    ],
    switchHint: 'Basculez entre la démarche métier et sa traduction en code.'
  },
  sections: {
    aboutEyebrow: 'Le lien entre le métier et la technologie',
    aboutTitle: 'À propos',
    aboutHeading: 'Comprendre le besoin. Construire la réponse.',
    aboutBody:
      'Professionnelle du digital à la croisée du développement logiciel, de l’analyse fonctionnelle et du management de projets technologiques. J’interviens sur tout le cycle de vie d’un projet : analyse des besoins, conception, coordination des équipes, développement et déploiement. Je m’intéresse particulièrement à l’automatisation des processus, à l’intelligence artificielle et à la transformation digitale.',
    portraitPlaceholder: 'Photo de Rotsy — TODO : ajouter votre portrait',
    expertiseEyebrow: 'Du besoin au produit',
    expertiseTitle: 'Trois façons de faire avancer un projet.',
    pillars: [
      {
        title: 'Développer',
        description:
          'Concevoir et développer des applications web, du backend aux interfaces, en gardant le besoin utilisateur au centre.'
      },
      {
        title: 'Analyser',
        description:
          'Recueillir les besoins, formaliser les exigences et modéliser les processus pour rendre la solution compréhensible et réalisable.'
      },
      {
        title: 'Piloter',
        description:
          'Coordonner les équipes et les livrables, relier les objectifs métier aux décisions produit et techniques.'
      }
    ],
    skillsTitle: 'Compétences techniques',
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
          'API REST',
          'Microservices',
          'POO'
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
        group: 'Données & architecture',
        items: [
          'PostgreSQL',
          'MySQL',
          'Oracle',
          'Modélisation de bases de données',
          'Architecture logicielle',
          'Systèmes distribués'
        ]
      },
      {
        group: 'DevOps & outils',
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
        group: 'IA & automatisation',
        items: [
          'Intégration d’API d’IA',
          'Automatisation de processus',
          'Workflows intelligents',
          'Notions de machine learning'
        ]
      },
      {
        group: 'Design & productivité',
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
    functionalSkillsTitle: 'Compétences fonctionnelles & stratégiques',
    functionalSkills: [
      'Analyse fonctionnelle',
      'Recueil des besoins',
      'BPM & BPMN',
      'Gestion de projets IT',
      'Product thinking',
      'Optimisation des processus',
      'Spécifications fonctionnelles et techniques',
      'Coordination d’équipes pluridisciplinaires',
      'Priorités & livrables',
      'CRM',
      'ERP',
      'Transformation digitale'
    ],
    journeyEyebrow: 'Expériences & formation',
    journeyTitle: 'Un parcours entre technologie et stratégie.',
    experienceTitle: 'Expériences',
    educationTitle: 'Formation',
    education: [
      {
        degree: 'Master 1 MBDS (Mobilité, Big Data & Systèmes Connectés), en cours',
        institution: 'Université Côte d’Azur, France',
        period: 'En cours'
      },
      {
        degree: 'Licence en Informatique, Développement Web & Design',
        institution: 'IT University, Andoharanofotsy',
        period: '2026'
      },
      {
        degree: 'Certificat d’anglais niveau C2',
        institution: 'English Teaching Program (ETP)',
        period: '2026'
      }
    ],
    projectsEyebrow: 'Études de cas',
    projectsTitle: 'Des projets au croisement du produit et de la tech.',
    projectFilters: {
      all: 'Tous',
      development: 'Développement',
      analysis: 'Analyse',
      management: 'Pilotage'
    },
    projectCta: 'Voir l’étude de cas',
    projectTodo: 'Informations détaillées à compléter — TODO',
    contactEyebrow: 'Parlons de votre projet',
    contactTitle: 'Une idée à faire avancer ?',
    contactIntro:
      'Décrivez votre besoin ou votre projet. Je vous répondrai par email.',
    form: {
      name: 'Nom',
      email: 'Email',
      subject: 'Objet',
      message: 'Message',
      consent:
        'J’accepte que mes informations soient utilisées pour répondre à ma demande.',
      submit: 'Envoyer le message',
      sending: 'Envoi en cours…',
      success: 'Merci, votre message a bien été envoyé.',
      error:
        'L’envoi n’a pas abouti. Votre message est conservé ; vous pouvez réessayer ou écrire directement par email.',
      emailFallback: 'Écrire par email',
      required: 'Ce champ est obligatoire.',
      invalidEmail: 'Veuillez saisir une adresse email valide.',
      consentRequired: 'Votre consentement est nécessaire pour envoyer ce formulaire.',
      honeypotLabel: 'Ne pas remplir ce champ'
    }
  },
  experiences: [
    {
      role: 'Analyste fonctionnelle',
      organization: 'Yas Madagascar',
      period: 'Octobre 2026 – aujourd’hui',
      bullets: [
        'Analyse des besoins métier et formalisation des exigences fonctionnelles',
        'Évolution et optimisation des outils CRM et des solutions digitales',
        'Structuration des processus et identification des automatisations possibles',
        'Collaboration entre équipes techniques et opérationnelles',
        'Participation à la conception de solutions Selfcare B2B et à l’amélioration de l’expérience utilisateur'
      ]
    },
    {
      role: 'Cheffe de projet IT',
      organization: 'NS Languages',
      period: 'Février – septembre 2026',
      bullets: [
        'Pilotage du développement d’une plateforme d’apprentissage en ligne',
        'Recueil des besoins, coordination de la conception et du développement',
        'Gestion des cours, évaluations, abonnements et paiements',
        'Fonctionnalités pédagogiques interactives et assistance par IA',
        'Contribution à la digitalisation de l’offre ; le chiffre d’affaires de l’école a doublé sur la période'
      ]
    },
    {
      role: 'Stagiaire à la Direction des Systèmes d’Information',
      organization: 'Orange Madagascar',
      period: 'Septembre 2025 – janvier 2026',
      bullets: [
        'Participation à la conception d’une plateforme d’orchestration et de supervision des processus métiers',
        'Analyse et modélisation BPMN',
        'Développement backend et frontend',
        'Exécution, supervision et suivi des processus',
        'Exploration de l’IA pour détecter les anomalies et prédire les délais'
      ]
    },
    {
      role: 'Co-fondatrice & Chief Operating Officer',
      organization: 'Lavanty.online',
      period: 'Dates à confirmer — TODO',
      bullets: [
        'Structuration et développement d’une marketplace digitale',
        'Transformation de la vision en objectifs opérationnels',
        'Coordination des équipes, processus internes et indicateurs de performance',
        'Contribution au produit, à l’expérience utilisateur et aux solutions de paiement'
      ]
    }
  ],
  projects: [
    {
      slug: 'plateforme-apprentissage',
      title: 'Plateforme d’apprentissage en ligne',
      categories: ['management', 'development'],
      summary:
        'Pilotage du développement d’une plateforme réunissant cours, évaluations, abonnements et paiements.',
      context:
        'NS Languages a digitalisé son offre avec une plateforme d’apprentissage en ligne.',
      need:
        'TODO — préciser le besoin initial publiable, sans information interne ou confidentielle.',
      role:
        'Pilotage du développement, recueil des besoins et coordination de la conception et du développement.',
      solution:
        'La plateforme comprend la gestion des cours, des évaluations, des abonnements et des paiements, ainsi que des fonctionnalités pédagogiques interactives et une assistance par IA.',
      technologies: ['TODO — technologies à confirmer'],
      outcome:
        'La contribution à la digitalisation de l’offre a accompagné le doublement du chiffre d’affaires de l’école sur la période.'
    },
    {
      slug: 'orchestration-processus',
      title: 'Plateforme d’orchestration des processus métiers',
      categories: ['analysis', 'development'],
      summary:
        'Conception et développement d’une plateforme d’orchestration et de supervision des processus métiers.',
      context:
        'Projet réalisé lors d’un stage à la Direction des Systèmes d’Information d’Orange Madagascar.',
      need:
        'Superviser et suivre l’exécution des processus métiers.',
      role:
        'Analyse et modélisation BPMN, développement backend et frontend, exécution, supervision et suivi des processus.',
      solution:
        'Participation à la conception de la plateforme et exploration de l’IA pour détecter les anomalies et prédire les délais.',
      technologies: ['TODO — technologies à confirmer'],
      outcome: 'TODO — résultat publiable à confirmer.'
    },
    {
      slug: 'lavanty-marketplace',
      title: 'Lavanty.online — marketplace digitale',
      categories: ['management', 'analysis'],
      summary:
        'Structuration et développement d’une marketplace, du cadrage opérationnel à l’expérience produit.',
      context:
        'Marketplace digitale cofondée par Rotsy Evah Raveloson.',
      need:
        'TODO — préciser le besoin utilisateur publiable.',
      role:
        'Co-fondatrice et Chief Operating Officer : objectifs opérationnels, coordination, processus et indicateurs.',
      solution:
        'Contribution au produit, à l’expérience utilisateur et aux solutions de paiement.',
      technologies: ['TODO — technologies à confirmer'],
      outcome: 'TODO — résultat publiable à confirmer.'
    }
  ],
  footer: {
    privacy: 'Confidentialité',
    rights: 'Tous droits réservés.',
    backToTop: 'Retour en haut'
  },
  privacy: {
    title: 'Confidentialité | Rotsy Evah Raveloson',
    description:
      'Informations sur l’utilisation des données envoyées via le formulaire de contact.',
    heading: 'Confidentialité du formulaire de contact',
    body: [
      'Les informations saisies dans le formulaire (nom, adresse email, objet et message) sont utilisées uniquement pour traiter votre demande et vous répondre.',
      'Le formulaire est transmis par Web3Forms. Le message n’est envoyé qu’après votre consentement explicite. Les règles de conservation et de traitement appliquées par le service sont à consulter dans sa documentation.',
      'Pour toute question concernant votre demande, contactez-moi à rotsyevahraveloson@gmail.com.'
    ],
    back: 'Retour à l’accueil'
  },
  notFound: {
    title: 'Page introuvable | Rotsy Evah Raveloson',
    description: 'La page demandée est introuvable.',
    heading: 'Cette page n’existe pas.',
    body: 'Le lien a peut-être changé ou la page n’est plus disponible.',
    back: 'Retour à l’accueil'
  },
  projectPage: {
    back: 'Retour aux projets',
    context: 'Contexte',
    need: 'Besoin',
    role: 'Mon rôle',
    solution: 'Solution',
    technologies: 'Technologies',
    outcome: 'Résultat',
    todo: 'À compléter — TODO'
  }
};
