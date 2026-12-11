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
  resumeUrl: '/cv/cv_Rotsy_RAVELOSON.pdf',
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
    portraitPlaceholder: 'Photo de Rotsy',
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
      role: 'Développeuse web et cheffe de projet',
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
      role: 'Stagiaire développeuse web full-stack, DSI',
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
      period: '2024 – aujourd’hui',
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
      'Pilotage du développement d’une plateforme e-learning réunissant gestion pédagogique, cours multimédias, évaluations, abonnements, paiements et assistance par intelligence artificielle.',
    context:
      'NS Languages souhaitait digitaliser son offre de formation et proposer un environnement d’apprentissage accessible en ligne.',
    need:
      'Centraliser la gestion des apprenants, des enseignants, des formations et des inscriptions, tout en digitalisant le suivi pédagogique et les paiements. L’objectif était de proposer une expérience d’apprentissage flexible et accessible à distance.',
    role:
      'Cheffe de projet IT : pilotage du projet, recueil et formalisation des besoins, définition des fonctionnalités, coordination de la conception et du développement, structuration des parcours utilisateurs et suivi de la réalisation technique.',
    solution:
      'Développement d’une plateforme e-learning comprenant la gestion des cours avec contenus vidéo, audio et PDF, les espaces apprenants et enseignants, le choix de l’enseignant par session, les séances d’accompagnement via WhatsApp deux fois par semaine, les abonnements, les paiements et un chatbot d’assistance basé sur l’IA.',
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
      'Intégration IA',
      'Intégration de services de paiement'
    ],
    outcome:
      'Contribution à la transformation digitale de l’école et à l’évolution de son modèle de formation. Le chiffre d’affaires de l’établissement a doublé durant la période du projet, de février à septembre 2026.'
  },
  {
    slug: 'orchestration-processus',
    title: 'Plateforme d’orchestration des processus métiers',
    categories: ['analysis', 'development'],
    summary:
      'Conception et développement d’une plateforme intelligente de modélisation, d’exécution, d’orchestration et de supervision des processus métiers.',
    context:
      'Projet réalisé au sein de la Direction des Systèmes d’Information d’Orange Madagascar dans le cadre de mon stage de fin d’études.',
    need:
      'Proposer un environnement centralisé permettant de modéliser les processus métiers, d’orchestrer leur exécution et de suivre leurs instances. Le projet visait également à améliorer la visibilité sur les activités, faciliter la détection des anomalies et anticiper les retards grâce à l’analyse intelligente des données.',
    role:
      'Stagiaire en développement logiciel : analyse des besoins, modélisation BPMN, conception technique, développement backend et frontend, intégration du moteur d’exécution des processus, supervision des instances et exploration de fonctionnalités prédictives basées sur le Machine Learning.',
    solution:
      'Développement d’une plateforme BPM intégrant la modélisation et l’exécution des workflows BPMN, la gestion et le suivi des instances de processus, un système d’événements avec Kafka, un tableau de bord de supervision et des fonctionnalités d’analyse intelligente. Le volet IA explore la détection d’anomalies avec Isolation Forest et la prédiction des délais avec des modèles de Machine Learning.',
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
      'Conception et réalisation d’un prototype de plateforme unifiant modélisation BPMN, orchestration, supervision et exploration de capacités prédictives. Le projet a constitué le support de mon mémoire de Licence en Informatique.'
  },
  {
    slug: 'lavanty-marketplace',
    title: 'Lavanty.online — Marketplace digitale',
    categories: ['management', 'analysis'],
    summary:
      'Co-conception et développement d’une marketplace d’enchères en ligne, combinant stratégie produit, expérience utilisateur, architecture web et solutions de paiement.',
    context:
      'Lavanty.online est une marketplace digitale cofondée avec l’ambition de faciliter les échanges entre vendeurs et acheteurs à travers un système de ventes aux enchères en ligne.',
    need:
      'Créer une plateforme de commerce digital permettant aux vendeurs de publier leurs articles et aux acheteurs de participer à des enchères en ligne. La solution devait structurer les interactions entre utilisateurs, gérer les transactions et offrir une expérience d’enchères fluide.',
    role:
      'Co-fondatrice et Chief Operating Officer : structuration opérationnelle, définition des objectifs, coordination des équipes, organisation des processus et suivi des indicateurs. Implication technique dans la conception UX/UI, le développement de la plateforme, l’intégration des paiements et le déploiement.',
    solution:
      'Développement d’une marketplace comprenant les espaces acheteurs et vendeurs, la publication et la gestion des annonces, les enchères en ligne, les mécanismes d’enchères automatiques, la prolongation des ventes selon les règles définies, un système de crédits internes appelé Krédi et l’intégration de solutions de paiement, notamment l’étude de l’intégration MVola.',
    technologies: [
      'JavaScript',
      'Node.js',
      'React',
      'HTML5',
      'CSS3',
      'REST API',
      'npm',
      'Git',
      'Intégration de solutions de paiement'
    ],
    outcome:
      'Contribution à la conception, au développement et à la structuration opérationnelle d’un produit marketplace, depuis la vision initiale jusqu’à la réalisation de ses fonctionnalités et mécanismes transactionnels.'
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
    outcome: 'Résultat'
  }
};
