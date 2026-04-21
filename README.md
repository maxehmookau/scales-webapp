# Scale Practice

A flashcard-style web app for practising piano scales for an exam. Each session shuffles the full syllabus and presents one scale at a time with a randomly assigned articulation (legato or staccato) for examiner's choice scales — simulating real exam conditions.

## Syllabus

47 scales across 12 categories, expanding to 77 cards per session when both articulations are required:

- Similar Motion (major & minor, harmonic & melodic)
- Sixth Apart (major & harmonic minor)
- Contrary Motion (major & harmonic minor)
- Legato Scale in Thirds
- Staccato Scale in Sixths
- Chromatic
- Whole-Tone
- Arpeggios (major & minor, 2nd inversion)
- Dominant Sevenths
- Diminished Sevenths

## Usage

```
npm install
npm run dev
```

Press **Space** to advance to the next scale, or click the button. Hit **Reset** to reshuffle and start a new session.

## Build

```
npm run build
```

Static output goes to `dist/`, ready to deploy anywhere (Netlify, Vercel, GitHub Pages, etc.).

## Stack

- React
- Vite
