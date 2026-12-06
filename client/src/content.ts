export type Project = {
  id: 'nivesh' | 'serena' | 'waste' | 'ecg';
  title: string;
  eyebrow: string;
  category: 'Full stack' | 'AI / ML' | 'AI + IoT';
  description: string;
  story: string;
  stack: string[];
  repo: string;
  visual: string;
  accent: string;
  fact?: string;
};

export const projects: Project[] = [
  {
    id: 'nivesh',
    title: 'NiveshCore360',
    eyebrow: 'Investment intelligence, made legible',
    category: 'Full stack',
    description: 'An enterprise investment management desktop app that turns complex portfolios into decisions people can inspect.',
    story: 'NiveshCore360 brings polymorphic asset management, portfolio analytics, an AI advisor, multi-factor authentication and browser access into one Java-based workspace.',
    stack: ['Java 21', 'Spring Boot', 'Java Swing', 'JFreeChart', 'H2 / MySQL', 'Docker'],
    repo: 'https://github.com/samikshanimje/NiveshCore360',
    visual: 'portfolio',
    accent: '#f9a58e',
  },
  {
    id: 'serena',
    title: 'Serena',
    eyebrow: 'A softer place for reflection',
    category: 'AI / ML',
    description: 'An AI-powered mental wellness platform for tracking daily patterns, reflecting with more intention, and finding a calmer rhythm.',
    story: 'The full MERN platform includes mood, sleep, stress and hydration logs; journal analysis; breathing and meditation; generated soundscapes; a gratitude jar; an emotion wheel; and a RAG memory assistant.',
    stack: ['React', 'TypeScript', 'Express', 'MongoDB', 'Framer Motion', 'Web Audio API'],
    repo: 'https://github.com/samikshanimje/serena',
    visual: 'serena',
    accent: '#a7eeb9',
  },
  {
    id: 'waste',
    title: 'Smart Waste Segregation',
    eyebrow: 'Waste, seen as a systems problem',
    category: 'AI + IoT',
    description: 'An AI and IoT system for classifying common waste types and connecting the physical bin to a more helpful digital experience.',
    story: 'The system combines a TensorFlow CNN classifier, Python REST layer, React dashboard, RAG chatbot and ESP32 hardware with ultrasonic sensing and a servo mechanism.',
    stack: ['TensorFlow', 'Python', 'React', 'TypeScript', 'ESP32', 'RAG'],
    repo: 'https://github.com/samikshanimje/Smart-waste-segregation',
    visual: 'waste',
    accent: '#d9ff76',
    fact: 'Selected among the Top 70 of 700+ teams at HackGenX 2026.',
  },
  {
    id: 'ecg',
    title: 'Smart ECG Monitor',
    eyebrow: 'Signal into understanding',
    category: 'AI / ML',
    description: 'A work-in-progress wearable ECG monitoring system exploring real-time visualization and intelligent arrhythmia analysis.',
    story: 'The final-year project brings together ESP32 and AD8232 data acquisition, a Python/TensorFlow CNN-LSTM pipeline, and a React dashboard for monitoring ECG signals.',
    stack: ['ESP32', 'AD8232', 'TensorFlow', 'CNN-LSTM', 'Python', 'React'],
    repo: 'https://github.com/samikshanimje/Smart_ECG_Project',
    visual: 'ecg',
    accent: '#c6aaff',
  },
];

export const skills = [
  { name: 'React + TypeScript', projects: ['serena', 'waste', 'ecg'] },
  { name: 'Applied AI / ML', projects: ['serena', 'waste', 'ecg'] },
  { name: 'Java + Spring', projects: ['nivesh'] },
  { name: 'Data & visualisation', projects: ['nivesh', 'serena', 'ecg'] },
  { name: 'Human-centred systems', projects: ['serena', 'waste', 'nivesh'] },
];

export const approach = [
  ['01', 'Listen first', 'Start with the people, constraints and the real shape of the problem.'],
  ['02', 'Make it tangible', 'Turn an unclear idea into a prototype, a flow, or something testable.'],
  ['03', 'Build the system', 'Connect the product surface to the data, logic and engineering behind it.'],
  ['04', 'Refine the feeling', 'Keep improving until the experience is clear, useful and worth returning to.'],
];
