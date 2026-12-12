// Edit the copy here, then run `npm run build`. Both languages share the same page keys.
export const links = {
  instagram: 'https://www.instagram.com/ulbcubesat/',
  linkedin: 'https://be.linkedin.com/company/ulb-cubesat-team',
  email: 'cubesat.team@ulb.be',
};

// `role` is { en, fr }; `board: true` adds a "Board" tag. Members with `group: 'management'` are shown in their own group; other members without `lead` are shown as leads; `lead` (a lead's name) sets the order of the team members. Set `photo` to a file in assets/ (e.g. 'team/enzo.webp', a 256×256 square) to replace the initials.
export const members = [
  { name: 'Enzo Lottin', initials: 'EL', role: { en: 'Systems Engineer & Team Leader', fr: 'Ingénieur système et chef d’équipe' }, board: true, photo: 'team/enzo.webp' },
  { name: 'Gabriel Fallik', initials: 'GF', role: { en: 'OBC Engineering Lead', fr: 'Responsable OBC' }, board: true, photo: 'team/gabriel.webp' },
  { name: 'Edouard Desmedt', initials: 'ED', role: { en: 'ADCS Engineering Lead', fr: 'Responsable ADCS' }, board: true, photo: 'team/edouard.webp' },
  { name: 'Pablo Napolitano', initials: 'PN', role: { en: 'Structural & Thermal Engineering Lead', fr: 'Responsable structure et thermique' }, board: true, photo: 'team/pablo.webp' },
  { name: 'Jules Haut', initials: 'JH', role: { en: 'EPS Engineering Lead', fr: 'Responsable EPS' }, board: false, photo: 'team/jules.webp' },
  { name: 'Jean Van Beneden', initials: 'JV', role: { en: 'TT&C Engineering Lead', fr: 'Responsable TT&C' }, board: false, photo: 'team/jean.webp' },
  { name: 'Alezia Musielak', group: 'management', initials: 'AM', role: { en: 'Head of Legal & Partnerships', fr: 'Responsable juridique et partenariats' }, board: false, photo: 'team/alezia.webp' },
  { name: 'Gael Derbaise', lead: 'Jean Van Beneden', initials: 'GD', role: { en: 'TT&C Engineering', fr: 'Ingénierie TT&C' }, board: true, photo: 'team/gael.webp' },
  { name: 'Matteo Napolitano', lead: 'Enzo Lottin', initials: 'MN', role: { en: 'Systems Engineering', fr: 'Ingénierie système' }, board: false, photo: 'team/matteo.webp' },
  { name: 'Marco Paniura', lead: 'Edouard Desmedt', initials: 'MP', role: { en: 'ADCS Engineering', fr: 'Ingénierie ADCS' }, board: false, photo: 'team/marco.webp' },
  { name: 'Joe Dahdah', lead: 'Edouard Desmedt', initials: 'JD', role: { en: 'ADCS Star Tracker', fr: 'ADCS – capteur stellaire' }, board: false, photo: 'team/joe.webp' },
  { name: 'Ayman Salah', lead: 'Pablo Napolitano', initials: 'AS', role: { en: 'Structural & Thermal Engineering', fr: 'Ingénierie structure et thermique' }, board: false, photo: 'team/ayman.webp' },
  { name: 'Olivia Oubessilek', lead: 'Jules Haut', initials: 'OO', role: { en: 'EPS Engineering', fr: 'Ingénierie EPS' }, board: false, photo: 'team/olivia.webp' },
  { name: 'Harry Fotso', lead: 'Gabriel Fallik', initials: 'HF', role: { en: 'Spacecraft Operations Software Engineering', fr: 'Ingénierie logicielle des opérations du satellite' }, board: false, photo: 'team/harry.webp' },
];
export const supporters = [
  { name: 'Prof. Axel Coussement', department: 'ATM' },
  { name: 'Prof. Thierry Magin', department: 'ATM' },
  { name: 'Prof. François Quitin', department: 'BEAMS' },
  { name: 'Cédric Boey', department: 'BAPP' },
];

// Organisations supporting the project, shown on the home and partners pages and, as logos, in the home page hero.
// `logo` is the light-theme file in assets/, `logoDark` the version for the dark theme; `width`/`height` are the files' pixel size.
export const organisations = [
  {
    name: { en: 'European Space Agency', fr: 'Agence spatiale européenne' }, alt: { en: 'European Space Agency (ESA)', fr: 'Agence spatiale européenne (ESA)' },
    logo: 'images/esa-logo.png', logoDark: 'images/esa-logo-white.png', width: 600, height: 322,
    text: {
      en: 'The ULB CubeSat Team is officially supported by the European Space Agency (ESA) through Fly Your Satellite! Design Booster 3, part of ESA’s Fly Your Satellite! programme for university CubeSat teams.',
      fr: 'La ULB CubeSat Team est officiellement soutenue par l’Agence spatiale européenne (ESA) dans le cadre de Fly Your Satellite! Design Booster 3, qui fait partie du programme Fly Your Satellite! de l’ESA destiné aux équipes universitaires de CubeSat.',
    },
  },
  {
    name: { en: 'von Karman Institute for Fluid Dynamics', fr: 'Institut von Karman de dynamique des fluides' }, alt: { en: 'von Karman Institute for Fluid Dynamics (VKI)', fr: 'Institut von Karman de dynamique des fluides (VKI)' },
    logo: 'images/vki-logo.png', logoDark: 'images/vki-logo-white.png', width: 720, height: 202,
    text: {
      en: 'The von Karman Institute for Fluid Dynamics (VKI) supports the team with its experts, its knowledge and access to its facilities.',
      fr: 'L’Institut von Karman de dynamique des fluides (VKI) soutient l’équipe par l’expertise de ses spécialistes, ses connaissances et l’accès à ses installations.',
    },
  },
];

// Add real, dated posts here, newest first.
// Example: { date: '2027-01-15', title: {en: '…', fr: '…'}, body: {en: '…', fr: '…'} }
export const announcements = [];

export const copy = {
  en: {
    name: 'ULB CubeSat Team',
    nav: { home: 'Home', team: 'Team', payload: 'Mission', partners: 'Partners', recruitment: 'Join us', design: 'Spacecraft', announcements: 'News' },
    meta: 'A student-led 3U CubeSat project at the Université libre de Bruxelles, studying an ABEP air-intake prototype for very low Earth orbit.',
    school: 'École polytechnique de Bruxelles',
    skip: 'Skip to content', menu: 'Menu', closeMenu: 'Close menu', language: 'Language', darkTheme: 'Dark theme',
    board: 'Board',
    footerLine: 'A student project at the École polytechnique de Bruxelles, Université libre de Bruxelles.',
    contact: 'Contact', socials: 'Follow us', back: 'Go to the home page', partOf: 'A project of',
    logoAlt: 'École polytechnique de Bruxelles, Université libre de Bruxelles',
    supportedBy: 'Supported by',
    support: { eyebrow: 'Supported by', title: 'Organisations supporting the project' },
    home: {
      eyebrow: 'Student space project · ULB',
      title: 'Studying air intakes in very low Earth orbit',
      intro: 'The ULB CubeSat Team is a group of engineering students developing a 3U CubeSat that will carry an air-intake prototype for atmosphere-breathing electric propulsion (ABEP) research.',
      primary: 'About the payload', secondary: 'Join the team',
      facts: [['3U', 'CubeSat format'], ['ABEP', 'Air-intake prototype'], ['~200 km', 'Initial target altitude'], ['BA2–MA2', 'Student contributors']],
      missionLabel: 'Mission', missionTitle: 'Why very low Earth orbit?',
      missionText: [
        'Around 200 km above the Earth, a thin residual atmosphere remains. ABEP concepts aim to collect this gas and use it as propellant, which could let spacecraft operate for long periods at altitudes where drag would otherwise bring them down quickly.',
        'Our mission focuses on the first stage of that chain: the air intake. The CubeSat carries an intake prototype to study how residual atmospheric particles can be collected. The satellite itself has no onboard propulsion.',
      ],
      missionLink: 'Read about the payload',
      stepsTitle: 'Objectives',
      steps: [
        ['Collection', 'Investigate how an intake captures particles from the residual atmosphere.'],
        ['Performance', 'Evaluate the behaviour of an ABEP air-intake prototype.'],
        ['Integration', 'Design and integrate the experiment on a 3U CubeSat platform.'],
      ],
      exploreTitle: 'More about the project',
      explore: [
        ['team', 'Team', 'The students and academic staff involved in the project.'],
        ['payload.html#spacecraft', 'Spacecraft', 'The 3U platform and the subsystems being developed.'],
        ['announcements', 'News', 'Milestones and updates from the team.'],
      ],
      joinTitle: 'Team full for 2026–2027',
      joinText: 'Thank you for your interest. Applications are closed for this academic year.',
      joinLink: 'Recruitment',
    },
    team: {
      eyebrow: 'Team', title: 'The team',
      intro: 'The project is run by students of the École polytechnique de Bruxelles, with support from academic staff across ULB.',
      section: 'Students', leadsTitle: 'Engineering leads', managementTitle: 'Management', membersTitle: 'Team members',
      joinTitle: 'Interested in contributing?', joinText: 'The team is full for 2026–2027. Applications are closed for this academic year.', joinLink: 'Recruitment',
      supportTitle: 'Academic support', supportText: 'Members of ULB research departments who support the project.',
    },
    payload: {
      hero: { eyebrow: 'Mission', title: 'Payload and spacecraft', intro: 'An air-intake experiment for atmosphere-breathing electric propulsion research, carried by a 3U CubeSat.' },
      eyebrow: 'Payload', title: 'ABEP air-intake prototype',
      intro: 'The payload is an air-intake prototype for atmosphere-breathing electric propulsion research. The experiment studies the collection of residual atmospheric particles in very low Earth orbit.',
      definition: 'ABEP stands for Atmosphere-Breathing Electric Propulsion. This mission studies the air intake only.',
      scope: 'Scope: air intake only. No onboard propulsion.',
      diagramLabel: 'Experiment principle (simplified)', particles: 'Residual atmosphere', inlet: 'Air intake', collected: 'Collection chamber',
      diagramNote: 'Schematic diagram. Final geometry and instrumentation are under development.',
      selectLabel: 'Experiment overview',
      tabs: [
        { id: 'environment', label: 'Environment', heading: 'A very thin atmosphere', body: 'The mission targets very low Earth orbit (VLEO), around 200 km in the initial concept. The final orbit has not been fixed yet.' },
        { id: 'intake', label: 'Intake', heading: 'Collecting residual gas', body: 'The prototype is designed to collect and compress particles from the residual atmosphere. Its geometry and performance targets are being defined as the design progresses.' },
        { id: 'experiment', label: 'Experiment', heading: 'Measuring intake performance', body: 'The goal is to characterise the intake on a 3U CubeSat. The measurement approach, sensors and validation plan are currently being developed.' },
      ],
    },
    recruitment: {
      eyebrow: 'Join us', title: 'Join the team',
      intro: 'Thank you for your interest. Our team is now full for the 2026–2027 academic year, and applications are closed.',
      badge: 'Applications closed for 2026–2027', secondary: 'Questions? Email us',
      pathwaysTitle: 'Ways to take part',
      pathways: [
        ['Master 1', 'Master project', '5 ECTS projects on a real satellite in development. Topics are defined together with the team and are multidisciplinary, so you work alongside students from other engineering fields.'],
        ['Master 2', 'Master’s thesis', 'CubeSat-related thesis topics, with an academic supervisor.'],
        ['BA2 to MA2', 'Independent project', 'Work on a topic that matches your interests, with regular team meetings and a sustained commitment.'],
      ],
      skillsTitle: 'Relevant skills', skills: ['CAD and 3D printing', 'Electronics and PCB design', 'Telecommunications', 'C and Python', 'MATLAB / Simulink', 'Power systems'],
      processTitle: 'Interested for next year?', processText: 'We are not taking new members this academic year. You can still email us to ask about future opportunities.',
    },
    design: {
      eyebrow: 'Spacecraft', title: 'Spacecraft design',
      intro: 'A 3U CubeSat platform built around the air-intake experiment. The design is currently at concept stage.',
      platformTitle: 'Platform overview', platformText: 'The spacecraft is at concept stage and its configuration is not final. Detailed design information will be published once it has been reviewed.',
      table: [['Format', '3U CubeSat'], ['Payload', 'ABEP air-intake prototype'], ['Propulsion', 'None'], ['Design phase', 'Concept']],
      disciplinesTitle: 'Subsystems', disciplines: [['Structure and integration', 'Mechanical design of the platform and integration of the experiment.'], ['Power and electronics', 'Electrical power and onboard electronics.'], ['Software and communications', 'Onboard software and the link between the spacecraft and the ground.'], ['Attitude determination', 'Estimating the orientation of the spacecraft.']],
    },
    partners: {
      eyebrow: 'Partners', title: 'Partner with us',
      intro: 'We are seeking partnerships for the 2026–2027 academic year. If your company, lab or organisation would like to support a student-built satellite, we would love to hear from you.',
      contact: 'Contact us about a partnership', subject: 'Partnership',
      waysTitle: 'Ways to get involved',
      ways: [['Expertise', 'Technical advice, design reviews or mentoring for our engineering leads.'], ['Hardware and facilities', 'Components, tools, or access to test and integration facilities.'], ['Funding', 'Financial support for prototypes, testing and launch preparation.']],
      ctaTitle: 'Interested?', ctaText: 'Write to us and we will get back to you to discuss how we could work together.',
    },
    announcements: {
      eyebrow: 'News', title: 'News',
      intro: 'Milestones and updates from the ULB CubeSat Team.',
      emptyTitle: 'No announcements yet', emptyText: 'Follow the team on Instagram and LinkedIn for the latest updates.',
    },
    notFound: { title: 'Page not found', text: 'The page you are looking for does not exist or has been moved.' },
  },
  fr: {
    name: 'ULB CubeSat Team',
    nav: { home: 'Accueil', team: 'Équipe', payload: 'Mission', partners: 'Partenaires', recruitment: 'Nous rejoindre', design: 'Satellite', announcements: 'Actualités' },
    meta: 'Un projet étudiant de CubeSat 3U à l’Université libre de Bruxelles, consacré à un prototype d’entrée d’air ABEP pour l’orbite terrestre très basse.',
    school: 'École polytechnique de Bruxelles',
    skip: 'Aller au contenu', menu: 'Menu', closeMenu: 'Fermer le menu', language: 'Langue', darkTheme: 'Thème sombre',
    board: 'Bureau',
    footerLine: 'Un projet étudiant de l’École polytechnique de Bruxelles, Université libre de Bruxelles.',
    contact: 'Contact', socials: 'Nous suivre', back: 'Retour à l’accueil', partOf: 'Un projet de',
    logoAlt: 'École polytechnique de Bruxelles, Université libre de Bruxelles',
    supportedBy: 'Avec le soutien de',
    support: { eyebrow: 'Avec le soutien de', title: 'Les organisations qui soutiennent le projet' },
    home: {
      eyebrow: 'Projet spatial étudiant · ULB',
      title: 'Étudier les entrées d’air en orbite terrestre très basse',
      intro: 'La ULB CubeSat Team est un groupe d’étudiants ingénieurs qui développe un CubeSat 3U embarquant un prototype d’entrée d’air pour la recherche sur la propulsion électrique à prise d’air atmosphérique (ABEP).',
      primary: 'Découvrir la charge utile', secondary: 'Rejoindre l’équipe',
      facts: [['3U', 'Format CubeSat'], ['ABEP', 'Prototype d’entrée d’air'], ['~200 km', 'Altitude visée initialement'], ['BA2–MA2', 'Étudiants contributeurs']],
      missionLabel: 'Mission', missionTitle: 'Pourquoi l’orbite très basse ?',
      missionText: [
        'Vers 200 km d’altitude, il subsiste une atmosphère résiduelle très ténue. Les concepts ABEP visent à collecter ce gaz pour l’utiliser comme ergol, ce qui permettrait à des satellites d’opérer longtemps à des altitudes où la traînée les ferait autrement redescendre rapidement.',
        'Notre mission porte sur le premier maillon de cette chaîne : l’entrée d’air. Le CubeSat embarque un prototype pour étudier la collecte des particules atmosphériques résiduelles. Le satellite lui-même n’a aucune propulsion embarquée.',
      ],
      missionLink: 'En savoir plus sur la charge utile',
      stepsTitle: 'Objectifs',
      steps: [
        ['Collecte', 'Étudier la capture des particules de l’atmosphère résiduelle par une entrée d’air.'],
        ['Performances', 'Évaluer le comportement d’un prototype d’entrée d’air ABEP.'],
        ['Intégration', 'Concevoir et intégrer l’expérience sur une plateforme CubeSat 3U.'],
      ],
      exploreTitle: 'En savoir plus sur le projet',
      explore: [
        ['team', 'Équipe', 'Les étudiants et le personnel académique impliqués dans le projet.'],
        ['payload.html#spacecraft', 'Satellite', 'La plateforme 3U et les sous-systèmes en développement.'],
        ['announcements', 'Actualités', 'Les étapes et nouvelles de l’équipe.'],
      ],
      joinTitle: 'Équipe complète pour 2026–2027',
      joinText: 'Merci de votre intérêt. Les candidatures sont closes pour cette année académique.',
      joinLink: 'Recrutement',
    },
    team: {
      eyebrow: 'Équipe', title: 'L’équipe',
      intro: 'Le projet est mené par des étudiants de l’École polytechnique de Bruxelles, avec le soutien de membres du personnel académique de l’ULB.',
      section: 'Étudiants', leadsTitle: 'Responsables', managementTitle: 'Gestion', membersTitle: 'Membres de l’équipe',
      joinTitle: 'Envie de contribuer ?', joinText: 'L’équipe est complète pour 2026–2027. Les candidatures sont closes pour cette année académique.', joinLink: 'Recrutement',
      supportTitle: 'Soutien académique', supportText: 'Des membres de services de recherche de l’ULB qui soutiennent le projet.',
    },
    payload: {
      hero: { eyebrow: 'Mission', title: 'Charge utile et satellite', intro: 'Une expérience d’entrée d’air pour la recherche sur la propulsion électrique à prise d’air atmosphérique, embarquée sur un CubeSat 3U.' },
      eyebrow: 'Charge utile', title: 'Prototype d’entrée d’air ABEP',
      intro: 'La charge utile est un prototype d’entrée d’air destiné à la recherche sur la propulsion électrique à prise d’air atmosphérique. L’expérience étudie la collecte des particules atmosphériques résiduelles en orbite terrestre très basse.',
      definition: 'ABEP signifie Atmosphere-Breathing Electric Propulsion. Cette mission étudie uniquement l’entrée d’air.',
      scope: 'Périmètre : entrée d’air uniquement. Aucune propulsion embarquée.',
      diagramLabel: 'Principe de l’expérience (simplifié)', particles: 'Atmosphère résiduelle', inlet: 'Entrée d’air', collected: 'Chambre de collecte',
      diagramNote: 'Schéma de principe. La géométrie et l’instrumentation définitives sont en cours de développement.',
      selectLabel: 'Aperçu de l’expérience',
      tabs: [
        { id: 'environment', label: 'Environnement', heading: 'Une atmosphère très ténue', body: 'La mission vise l’orbite terrestre très basse (VLEO), autour de 200 km dans le concept initial. L’orbite définitive n’est pas encore fixée.' },
        { id: 'intake', label: 'Entrée d’air', heading: 'Collecter le gaz résiduel', body: 'Le prototype est conçu pour collecter et comprimer les particules de l’atmosphère résiduelle. Sa géométrie et ses objectifs de performance sont définis au fil de la conception.' },
        { id: 'experiment', label: 'Expérience', heading: 'Mesurer les performances', body: 'L’objectif est de caractériser l’entrée d’air sur un CubeSat 3U. La méthode de mesure, les capteurs et le plan de validation sont en cours de développement.' },
      ],
    },
    recruitment: {
      eyebrow: 'Nous rejoindre', title: 'Rejoindre l’équipe',
      intro: 'Merci de votre intérêt. Notre équipe est désormais complète pour l’année académique 2026–2027 et les candidatures sont closes.',
      badge: 'Candidatures closes pour 2026–2027', secondary: 'Une question ? Écrivez-nous',
      pathwaysTitle: 'Comment participer',
      pathways: [
        ['Master 1', 'Projet de master', 'Projets de 5 ECTS sur un vrai satellite en développement. Les sujets sont définis avec l’équipe et sont multidisciplinaires : vous travaillez aux côtés d’étudiants d’autres filières d’ingénieur.'],
        ['Master 2', 'Mémoire', 'Sujets de mémoire liés au CubeSat, avec un promoteur académique.'],
        ['BA2 à MA2', 'Projet libre', 'Un sujet en lien avec vos centres d’intérêt, avec des réunions d’équipe régulières et un engagement dans la durée.'],
      ],
      skillsTitle: 'Compétences utiles', skills: ['CAO et impression 3D', 'Électronique et conception de PCB', 'Télécommunications', 'C et Python', 'MATLAB / Simulink', 'Systèmes de puissance'],
      processTitle: 'Intéressé pour l’an prochain ?', processText: 'Nous n’accueillons pas de nouveaux membres cette année académique. Vous pouvez toutefois nous écrire pour vous renseigner sur les opportunités futures.',
    },
    design: {
      eyebrow: 'Satellite', title: 'Conception du satellite',
      intro: 'Une plateforme CubeSat 3U conçue autour de l’expérience d’entrée d’air. La conception est actuellement au stade conceptuel.',
      platformTitle: 'Vue d’ensemble', platformText: 'Le satellite est au stade conceptuel et sa configuration n’est pas définitive. Les informations de conception détaillées seront publiées après validation.',
      table: [['Format', 'CubeSat 3U'], ['Charge utile', 'Prototype d’entrée d’air ABEP'], ['Propulsion', 'Aucune'], ['Phase de conception', 'Concept']],
      disciplinesTitle: 'Sous-systèmes', disciplines: [['Structure et intégration', 'Conception mécanique de la plateforme et intégration de l’expérience.'], ['Puissance et électronique', 'Alimentation électrique et électronique embarquée.'], ['Logiciel et communications', 'Logiciel de bord et liaison entre le satellite et le sol.'], ['Détermination d’attitude', 'Estimation de l’orientation du satellite.']],
    },
    partners: {
      eyebrow: 'Partenaires', title: 'Devenir partenaire',
      intro: 'Nous recherchons des partenaires pour l’année académique 2026–2027. Si votre entreprise, votre laboratoire ou votre organisation souhaite soutenir un satellite conçu par des étudiants, contactez-nous.',
      contact: 'Nous contacter pour un partenariat', subject: 'Partenariat',
      waysTitle: 'Comment nous soutenir',
      ways: [['Expertise', 'Conseils techniques, revues de conception ou mentorat pour nos responsables de sous-systèmes.'], ['Matériel et installations', 'Composants, outils, ou accès à des installations de test et d’intégration.'], ['Financement', 'Soutien financier pour les prototypes, les essais et la préparation du lancement.']],
      ctaTitle: 'Intéressé ?', ctaText: 'Écrivez-nous et nous reviendrons vers vous pour discuter d’une collaboration.',
    },
    announcements: {
      eyebrow: 'Actualités', title: 'Actualités',
      intro: 'Les étapes et nouvelles de la ULB CubeSat Team.',
      emptyTitle: 'Aucune actualité pour le moment', emptyText: 'Suivez l’équipe sur Instagram et LinkedIn pour les dernières nouvelles.',
    },
    notFound: { title: 'Page introuvable', text: 'La page demandée n’existe pas ou a été déplacée.' },
  },
};
