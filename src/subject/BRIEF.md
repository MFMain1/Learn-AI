# Subject brief: AI Mastery

What this app teaches and what has been decided, so any new work starts from the same place. This repository is public: keep names, employers and anything personal out of it.

## Goal

Understand how AI works underneath, from one neuron to large language models, then choose, build, evaluate and pitch AI systems in a real business. It assumes a quantitative background (vectors, calculus) and no machine learning. Lessons are short enough for daily study on a phone, and work offline.

## Look

Cyberpunk and Matrix: neon green on near-black, with cyan, magenta, yellow and violet for the other phases. Colors are in `config.js` and `theme.css`.

## Teaching voices

1. Hook card, "The Glitch": an everyday AI mystery, what is strange about it, and what the model learned from.
2. Picture card, "See the Geometry": a 3Blue1Brown style simulation the learner moves before seeing any symbols.
3. Explain card, "Build It From Scratch": Andrej Karpathy's build it yourself approach in Richard Feynman's plain words, then the equation and its name.
4. Sanity checks, "Feynman Sanity Check": push to an extreme, or scale one quantity and predict the ratio.

## Decisions

- Storage id: `learn-ai`. It names the saved progress on the phone, so it never changes. Lesson, module and question ids that have shipped never change either.
- Every lesson has an everyday example and a deep dive with specific chapters or papers.
- Every phase ends with a field case set in biotech and pharma (any modality, preclinical to commercial), plus the same method in one other industry.
- Difficulty (derivation-first questions, `rules.ramp`): light in Phase 1, rising through Phase 4, none in Phases 5 and 6, which are about concepts and decisions.
- Phases 5 and 6 need new question formats: pick the best design, order the steps, spot the risk, read the code. They are not built yet, and they start in the template as question plug-ins.
- The reference sheet holds equations, and the Math moves tab is on (vectors, algebra and calculus).

## Curriculum status (31Dec2026)

6 phases and 27 modules planned, with lesson titles in `data/curriculum.json`.

- Phase 1, Foundations (Modules 1 to 4): live, 13 lessons, 4 module exams and the phase exam.
- Phase 2, Neural networks from scratch (Modules 5 to 8): next.
- Phase 3, Representations (Modules 9 to 11): planned.
- Phase 4, Transformers and large language models (Modules 12 to 16): planned.
- Phase 5, The AI engineer toolkit (Modules 17 to 22): planned.
- Phase 6, The AI sector and the business case (Modules 23 to 27): planned.

Update this section in the pull request that adds a module.
