/**
 * subject/config.js: everything that makes this app about one subject.
 *
 * The engine (src/components, src/utils, src/questions, scripts/) reads these values and never
 * names a subject itself. To make a new subject app, change this file and the other files in
 * src/subject/, plus the icons in public/. Leave the engine alone, so an engine improvement can
 * be copied from one subject app to another without touching its content.
 *
 * This file is plain data (no imports): the app, the build (vite.config.js) and the content
 * check (scripts/check-content.mjs) all read it.
 */
export default {
  /* ------------------------------------------------------------------ */
  /* Identity                                                            */
  /* ------------------------------------------------------------------ */

  // Storage key for progress on the device. Every app needs its own: all your GitHub Pages
  // apps live on the same site (<user>.github.io), so two apps with the same id would share
  // one save. Lowercase letters, digits and dashes. Never change it after you start studying.
  id: 'learn-ai',

  name: 'AI Mastery', // home screen title, install name and browser tab
  shortName: 'Learn AI', // label under the Home Screen icon (12 characters or fewer)
  description: 'How AI works underneath, from one neuron to large language models. Five-minute lessons, touch simulations and spaced review. Works fully offline.',
  tagline: 'from one neuron to large language models', // Path tab: "N modules in N phases, <tagline>"

  /* ------------------------------------------------------------------ */
  /* Look                                                                */
  /* ------------------------------------------------------------------ */

  theme: {
    // Status bar, splash screen and the install background. Matches ink-900 in src/subject/theme.css.
    background: '#030a06',
    // One color per phase on the Path and Progress tabs (hex, used for rings and gradients).
    phaseColors: ['#39ff6a', '#00f0ff', '#ff2bd6', '#fcee0a', '#b026ff'],
    // The accent color for buttons, progress bars and the active tab is set in
    // src/subject/theme.css, where Tailwind can see it.
    // Simulation canvas colors (src/utils/draw.js COLORS): neon on the green-black background.
    simColors: {
      panel: 'rgba(6, 22, 13, 0.92)',
      grid: 'rgba(57, 255, 106, 0.07)',
      gridMajor: 'rgba(57, 255, 106, 0.18)',
      axis: 'rgba(190, 240, 205, 0.55)',
      text: '#d7f5df',
      muted: '#8fb39a',
      faint: '#5c7a66',
      cyan: '#00f0ff',
      amber: '#fcee0a',
      pink: '#ff2bd6',
      lime: '#39ff6a',
      violet: '#b026ff',
      green: '#39ff6a',
    },
    // Reference sheet diagram colors (src/components/diagrams/primitives.jsx C).
    diagramColors: {
      axis: '#5c7a66',
      text: '#8fb39a',
      cyan: '#00f0ff',
      amber: '#fcee0a',
      pink: '#ff2bd6',
      violet: '#b026ff',
      lime: '#39ff6a',
    },
  },

  /* ------------------------------------------------------------------ */
  /* Words on screen                                                     */
  /* ------------------------------------------------------------------ */

  labels: {
    // The reference sheet that grows with every finished lesson (the Σ button in a lesson).
    // For a subject without equations call it "Key ideas", "Rules", "Glossary" and so on.
    reference: {
      tab: 'Equations', // bottom tab label
      title: 'Equation sheet', // sheet heading
      item: 'equation', // one entry, lower case
      items: 'equations', // several entries, lower case
      pinned: 'Equations on screen', // panel shown under a question
      pickTitle: 'Pick your equations', // strategy step title
      buttonSymbol: 'Σ', // how the text refers to the header button
    },
    // The second reference tab: short refreshers that guided steps point to as hints
    // (src/subject/data/mathMoves.json). Set enabled to false to hide the tab.
    skills: {
      enabled: true,
      tab: 'Math moves',
      title: 'Math moves',
      subtitle: 'Vectors, algebra and calculus refreshers',
      intro: 'The vector, algebra and calculus moves that the math inside AI uses, each with what it is, why it is allowed and a small example. Inside a derivation, the hint button opens the one you need.',
      item: 'Math move',
    },
    // Field names shown when a module is opened on the Path tab (from src/subject/data/curriculum.json).
    module: {
      concepts: 'Core concepts',
      refresher: 'Math refresher',
      simulation: 'Touch simulation',
    },
    // Text for a "preview" module that opens early (a module with "preview": true).
    previewNote: 'Preview module: open early so you can try it now.',
  },

  /* ------------------------------------------------------------------ */
  /* Teaching styles                                                     */
  /* ------------------------------------------------------------------ */

  // Every lesson plays the same card sequence. For AI: an everyday AI mystery as the hook (what the
  // model learned from), a 3Blue1Brown style picture first, a Karpathy build-it-from-scratch explain
  // card in Feynman's plain words, and Feynman sanity checks at the extremes and under scaling.
  teaching: {
    hook: {
      label: 'The Glitch', // card 1: an everyday AI mystery
      wonder: 'What is strange here',
      relational: 'What it learned from',
      begin: 'Begin',
    },
    picture: {
      label: 'See the Geometry', // card 2: the simulation, before any symbols
      tryThis: 'Try this',
      locked: 'Move the simulation first',
      reveal: 'What does the picture show?',
      shows: 'What the picture shows',
    },
    explain: {
      label: 'Build It From Scratch', // card 3: plain words, then the equation
      toy: 'Toy model',
      what: 'What the operation is',
      measures: 'What we are measuring',
      why: 'Why we care',
      everyday: 'In everyday life',
      show: 'Show the equation',
      formula: 'The equation',
      names: 'Now it has a name',
    },
    sanity: {
      label: 'Feynman Sanity Check', // checks at the extremes and under scaling
      limit: 'Extreme limit',
      scaling: 'Scaling ratio',
      reveal: 'Guess first, then check',
    },
  },

  /* ------------------------------------------------------------------ */
  /* Content rules (npm run check, which runs before every build)        */
  /* ------------------------------------------------------------------ */

  rules: {
    // Minimum derivation-first questions ("plan.derive") per lesson, per module and per exam,
    // by phase id. Phases not listed use "default". Set all to 0 for a subject without derivations.
    // Agreed 08Dec2026: light in Phase 1, rising through Phase 4; none in the concept phases 5 and 6.
    ramp: {
      phase1: { lesson: 0, module: 1, exam: 2 },
      phase2: { lesson: 0, module: 2, exam: 3 },
      phase3: { lesson: 1, module: 3, exam: 3 },
      phase4: { lesson: 1, module: 3, exam: 3 },
      phase5: { lesson: 0, module: 0, exam: 0 },
      phase6: { lesson: 0, module: 0, exam: 0 },
      default: { lesson: 0, module: 1, exam: 2 },
    },
    moduleExamMin: 6, // questions in every end-of-module exam
    phaseExamPerModule: 3, // questions per written module in every end-of-phase exam
    equationsPerLesson: 1, // sheet entries every lesson adds (0 turns the rule off)
    questionsShowEquations: true, // every graded question lists sheet entries or has a plan
    keypadNeedsPlan: true, // every number-answer question has strategy coaching ("plan")
    firstStepSimulation: true, // every lesson opens on a simulation (picture before symbols)
    sanityKinds: ['limit', 'scaling'], // sanity check kinds every lesson's questions must include
    hookMaxSentences: 3, // the opening story stays short
    deepDive: { sections: 2, reading: 2 }, // minimum offline sections and chapter pointers per lesson
    meaningMax: 140, // characters in an equation's one-line meaning
    // Words the content may not use (whole words, any case). Titles and book names are exempt.
    bannedWords: [
      'delve', 'intricate', 'tapestry', 'pivotal', 'underscore', 'underscores', 'underscored', 'landscape',
      'foster', 'testament', 'enhance', 'enhances', 'enhanced', 'crucial', 'showcase', 'vibrant', 'realm',
      'seamless', 'seamlessly', 'robust', 'leverage', 'elevate', 'embark', 'unlock', 'unlocks', 'unlocked',
      'harness', 'meticulous', 'meticulously', 'garner', 'interplay', 'journey', 'game-changer',
    ],
    // Text the content may not contain (exact, case sensitive), with the reason shown on a match.
    bannedText: [{ text: 'ChemE', why: 'use an everyday application instead of a ChemE bridge' }],
  },
}
