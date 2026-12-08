// Content for the Project Atlas. Every fact here comes from the verified brief.
// Items marked VERIFY in comments are my plain-language readings of the brief, not new claims.

/** Flip to false before deploying. Shows clearly marked "needs your input" boxes. */
export const SHOW_PLACEHOLDERS = false;

export type CaseId = 'nivesh' | 'serena' | 'waste' | 'ecg';

export type Layer = { id: string; label: string; items: string[]; col: number; row?: number };

export type Case = {
  id: CaseId;
  n: string;
  short: string;
  title: string;
  premise: string;
  field: string;
  wip?: boolean;
  summary: string;
  scanProblem: string;
  problem: string;
  does: string[];
  how: string;
  stack: string[];
  domains: string[];
  layers: Layer[];
  links: [string, string][]; // VERIFY: layer-to-layer flow is my reading of the stack
  data: string;
  security: string | null;
  securityNeeds?: string;
  interesting: string;
  proof?: string;
  role: string | null; // not supplied in the brief
  repo: string;
  accent: string;
};

export const cases: Case[] = [
  {
    id: 'nivesh',
    n: '01',
    short: 'Nivesh',
    title: 'NiveshCore360',
    premise: 'Investment intelligence, made legible.',
    field: 'Full stack',
    summary: 'An enterprise investment management desktop application that turns complex portfolios into decisions people can inspect.',
    scanProblem: 'Making complex portfolios clear enough to inspect and decide from.',
    problem: 'Investment portfolios are complicated: many kinds of assets, many numbers, many views. NiveshCore360 explores how one application can turn that complexity into decisions people can inspect, with analytics they can see, an AI advisor, and sign-in protected by multi-factor authentication.',
    does: ['Manages different kinds of assets through polymorphic asset management', 'Turns portfolio data into analytics, visualised with JFreeChart', 'Offers an AI advisor', 'Protects access with multi-factor authentication', 'Opens in the browser as well as on the desktop'],
    how: 'A Spring Boot backend and a Java Swing desktop interface, built on Java 21. JFreeChart draws the visualisations; H2 / MySQL and Docker are part of the project stack.',
    stack: ['Java 21', 'Spring Boot', 'Java Swing', 'JFreeChart', 'H2', 'MySQL', 'Docker'],
    domains: ['Full-stack engineering', 'Java application development', 'Spring Boot backend engineering', 'SQL', 'DBMS', 'SQL and DBMS concepts', 'H2 and MySQL', 'Data visualisation', 'Finance / investment systems', 'Object-oriented programming', 'Polymorphism', 'Authentication and security-aware design', 'Docker / deployment concepts'],
    layers: [
      { id: 'ui', label: 'Interface', items: ['Java Swing desktop', 'JFreeChart visuals', 'Browser access'], col: 0 },
      { id: 'core', label: 'Spring Boot', items: ['Polymorphic assets', 'Portfolio analytics', 'AI advisor', 'Multi-factor auth'], col: 1 },
      { id: 'db', label: 'Data', items: ['H2 / MySQL'], col: 2 },
      { id: 'ship', label: 'Deployment', items: ['Docker'], col: 2, row: 1 },
    ],
    links: [['ui', 'core'], ['core', 'db']],
    data: 'H2 / MySQL are part of the project stack, with SQL and DBMS concepts explored through the investment-management system and its portfolio analytics.',
    security: 'Multi-factor authentication is part of the product. This is authentication and security-aware system design, not a cybersecurity specialisation.',
    interesting: 'Polymorphism does real work here: different kinds of assets are handled through one shared model. One product also spans a desktop interface, a backend, relational storage, analytics, an AI advisor and browser access.',
    role: null,
    repo: 'https://github.com/samikshanimje/NiveshCore360',
    accent: '#ffb59e',
  },
  {
    id: 'serena',
    n: '02',
    short: 'Serena',
    title: 'Serena',
    premise: 'A softer place for reflection.',
    field: 'Full stack · AI',
    summary: 'An AI-powered mental-wellness platform for tracking daily patterns, reflecting more intentionally, and finding a calmer rhythm.',
    scanProblem: 'Noticing daily patterns and reflecting with more intention.',
    problem: 'Mood, sleep, stress and hydration are easy to feel and harder to see. Serena explores a gentler way to track daily patterns, reflect more intentionally and find a calmer rhythm.',
    does: ['Logs mood, sleep, stress and hydration', 'Analyses journal entries', 'Guides breathing and meditation', 'Generates soundscapes', 'Offers a gratitude jar and an emotion wheel', 'Includes a RAG memory assistant'],
    how: 'A React and TypeScript front end with Framer Motion for movement and the Web Audio API for generated soundscapes, talking to an Express back end backed by MongoDB. A RAG memory assistant and journal analysis add the AI layer.',
    stack: ['React', 'TypeScript', 'Express', 'MongoDB', 'Framer Motion', 'Web Audio API'],
    domains: ['Full-stack development', 'MERN-style development', 'AI / ML-adjacent product design', 'RAG', 'MongoDB / NoSQL databases', 'Data logging and personal insights', 'Frontend experience design', 'Motion design', 'Web Audio', 'Human-centred systems', 'Mental-wellness product thinking'],
    layers: [
      { id: 'ui', label: 'Experience', items: ['React + TypeScript', 'Framer Motion', 'Web Audio soundscapes'], col: 0 },
      { id: 'api', label: 'Express API', items: ['Daily logging', 'Journal analysis'], col: 1 },
      { id: 'db', label: 'Data', items: ['MongoDB'], col: 2 },
      { id: 'ai', label: 'AI', items: ['RAG memory assistant'], col: 2, row: 1 },
    ],
    links: [['ui', 'api'], ['api', 'db'], ['api', 'ai']],
    data: 'The project uses Express and MongoDB alongside daily logging and journal analysis. The map shows the product layers described in the project brief.',
    security: null,
    securityNeeds: 'Mood and journal data is personal by nature. If Serena has verified authentication, encryption or privacy measures, tell me which ones and I will describe them accurately.',
    interesting: 'Several disciplines meet in one calm interface: personal data logging, journal analysis, a RAG memory assistant, soundscapes generated with the Web Audio API, and motion built with Framer Motion.',
    role: null,
    repo: 'https://github.com/samikshanimje/serena',
    accent: '#a7eeb9',
  },
  {
    id: 'waste',
    n: '03',
    short: 'Waste',
    title: 'Smart Waste Segregation',
    premise: 'Waste, seen as a systems problem.',
    field: 'AI + IoT',
    summary: 'An AI and IoT system that classifies common waste types and connects a physical bin to a more helpful digital experience.',
    scanProblem: 'Connecting a physical bin to a more helpful digital experience.',
    problem: 'Segregating waste takes more than a classifier. This project treats it as a system: a model that recognises common waste types, a bin that can act on the result, and a digital experience built around it.',
    does: ['Classifies common waste types with a TensorFlow CNN', 'Senses with an ultrasonic sensor and moves with a servo mechanism', 'Runs on ESP32 hardware', 'Shows results in a React dashboard', 'Answers questions through a RAG chatbot'],
    how: 'A TensorFlow CNN classifier and a Python REST layer form the intelligence. An ESP32 drives the ultrasonic sensor and servo mechanism, a React dashboard presents the system, and a RAG chatbot adds a conversational layer.',
    stack: ['TensorFlow', 'CNN', 'Python', 'REST APIs', 'React', 'RAG', 'ESP32', 'Ultrasonic sensor', 'Servo'],
    domains: ['Artificial intelligence', 'Machine learning', 'TensorFlow', 'Python backend', 'REST APIs', 'React dashboard', 'Internet of Things', 'Embedded systems', 'ESP32', 'Sensors and actuators', 'Hardware-software integration', 'RAG chatbot', 'Sustainability technology', 'Real-world systems design'],
    layers: [
      { id: 'hw', label: 'Hardware', items: ['ESP32', 'Ultrasonic sensor', 'Servo mechanism'], col: 0 },
      { id: 'rest', label: 'Python REST layer', items: ['REST APIs'], col: 1 },
      { id: 'ai', label: 'Intelligence', items: ['TensorFlow CNN', 'RAG chatbot'], col: 2 },
      { id: 'ui', label: 'Dashboard', items: ['React'], col: 2, row: 1 },
    ],
    links: [['hw', 'rest'], ['rest', 'ai'], ['rest', 'ui']],
    data: 'The project brings together sensing hardware, TensorFlow classification, a Python REST layer, a React dashboard and a RAG chatbot.',
    security: null,
    interesting: 'Hardware, a classifier, a REST layer, a dashboard and a RAG chatbot have to behave as one system.',
    proof: 'Selected among the Top 70 of 700+ teams at HackGenX 2026.',
    role: null,
    repo: 'https://github.com/samikshanimje/Smart-waste-segregation',
    accent: '#d9ff76',
  },
  {
    id: 'ecg',
    n: '04',
    short: 'ECG',
    title: 'Smart ECG Monitor',
    premise: 'Signal into understanding.',
    field: 'AI + IoT',
    wip: true,
    summary: 'A wearable ECG monitoring system exploring real-time visualisation and intelligent arrhythmia analysis.',
    scanProblem: 'Making a live ECG signal readable and exploring intelligent arrhythmia analysis.',
    problem: 'A raw ECG signal is hard to read at a glance. This work-in-progress final-year project explores how a wearable can capture the signal, show it in real time, and apply intelligent arrhythmia analysis. It is an engineering exploration, not a medical device.',
    does: ['Captures ECG signals with an AD8232 sensor on an ESP32', 'Visualises the signal in real time', 'Explores arrhythmia analysis with a CNN-LSTM pipeline'],
    how: 'An AD8232 ECG sensor feeds an ESP32. A Python and TensorFlow CNN-LSTM pipeline explores arrhythmia analysis, and a React dashboard shows the signal in real time.',
    stack: ['ESP32', 'AD8232', 'Python', 'TensorFlow', 'CNN-LSTM', 'React'],
    domains: ['AI / ML', 'Deep learning', 'CNN-LSTM', 'Signal processing', 'Biomedical data', 'IoT', 'Wearable systems', 'Embedded hardware', 'Sensor data acquisition', 'Real-time dashboards', 'Data visualisation'],
    layers: [
      { id: 'hw', label: 'Wearable hardware', items: ['AD8232 ECG sensor', 'ESP32'], col: 0 },
      { id: 'ml', label: 'Python pipeline', items: ['TensorFlow', 'CNN-LSTM', 'Arrhythmia analysis'], col: 1 },
      { id: 'ui', label: 'Dashboard', items: ['React', 'Real-time ECG view'], col: 2 },
    ],
    links: [['hw', 'ml'], ['ml', 'ui']],
    data: 'The work uses ESP32 and AD8232 data acquisition alongside a Python and TensorFlow CNN-LSTM pipeline and a React dashboard.',
    security: 'Biomedical signals are personal data. This project is a work in progress: no clinical accuracy, diagnosis, medical approval or health outcome is claimed.',
    interesting: 'It joins signal acquisition, a CNN-LSTM deep-learning pipeline and a real-time dashboard: hardware, machine learning and data visualisation in one chain. It is still being built.',
    role: null,
    repo: 'https://github.com/samikshanimje/Smart_ECG_Project',
    accent: '#c6aaff',
  },
];

export type TechGroup = { id: string; name: string; note: string; techs: { name: string; in: CaseId[] }[]; extra?: string };

export const atlasGroups: TechGroup[] = [
  { id: 'full', name: 'Full-stack', note: 'Interfaces, services and the logic between them.', techs: [
    { name: 'React', in: ['serena', 'waste', 'ecg'] }, { name: 'TypeScript', in: ['serena'] }, { name: 'Express', in: ['serena'] },
    { name: 'Spring Boot', in: ['nivesh'] }, { name: 'Java', in: ['nivesh'] }, { name: 'Python', in: ['waste', 'ecg'] } ] },
  { id: 'ui', name: 'Frontend and UI', note: 'How a system feels to the person using it.', techs: [
    { name: 'React', in: ['serena', 'waste', 'ecg'] }, { name: 'TypeScript', in: ['serena'] }, { name: 'Java Swing', in: ['nivesh'] },
    { name: 'Framer Motion', in: ['serena'] }, { name: 'Web Audio API', in: ['serena'] }, { name: 'Dashboards', in: ['waste', 'ecg'] },
    { name: 'Data visualisation', in: ['nivesh', 'ecg'] } ] },
  { id: 'data', name: 'Databases and data', note: 'Structured and flexible ways of keeping information.', techs: [
    { name: 'SQL', in: ['nivesh'] }, { name: 'DBMS', in: ['nivesh'] }, { name: 'H2', in: ['nivesh'] }, { name: 'MySQL', in: ['nivesh'] },
    { name: 'Relational modelling', in: ['nivesh'] }, { name: 'MongoDB', in: ['serena'] }, { name: 'NoSQL data handling', in: ['serena'] } ] },
  { id: 'ai', name: 'AI / ML', note: 'Models and retrieval put to work inside products.', techs: [
    { name: 'TensorFlow', in: ['waste', 'ecg'] }, { name: 'CNN', in: ['waste'] }, { name: 'CNN-LSTM', in: ['ecg'] },
    { name: 'RAG', in: ['serena', 'waste'] }, { name: 'AI advisor', in: ['nivesh'] }, { name: 'Journal analysis', in: ['serena'] },
    { name: 'Classification', in: ['waste'] } ] },
  { id: 'iot', name: 'IoT and hardware', note: 'Where software meets sensors and moving parts.', techs: [
    { name: 'ESP32', in: ['waste', 'ecg'] }, { name: 'AD8232', in: ['ecg'] }, { name: 'Ultrasonic sensors', in: ['waste'] },
    { name: 'Servo mechanisms', in: ['waste'] }, { name: 'Sensor data acquisition', in: ['ecg'] } ] },
  { id: 'sys', name: 'Systems and deployment', note: 'How the pieces are connected and delivered.', techs: [
    { name: 'Docker', in: ['nivesh'] }, { name: 'REST APIs', in: ['waste'] }, { name: 'Browser access', in: ['nivesh'] },
    { name: 'Desktop applications', in: ['nivesh'] } ] },
  { id: 'sec', name: 'Security-aware engineering', note: 'A small, honest thread: authentication in one project.', techs: [
    { name: 'Multi-factor authentication', in: ['nivesh'] }, { name: 'Authentication-aware design', in: ['nivesh'] } ],
    extra: 'Scope: authentication and security-aware design in NiveshCore360. This is not presented as a cybersecurity specialisation.' },
];

export const securityPlaceholder = 'Add verified cybersecurity work here: projects, coursework, certifications, tools or achievements. Nothing is claimed until you supply it.';

