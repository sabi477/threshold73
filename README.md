# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# THRESHOLD'73 🚂

> *"Mama, take this badge off of me / I can't use it anymore"*
> — Bob Dylan, Knockin' on Heaven's Door (1973)

**Live Demo:** [https://threshold73.vercel.app/](https://threshold73.vercel.app/)
**Repository:** [https://github.com/sabi477/threshold73](https://github.com/sabi477/threshold73)

---

## Project Overview

THRESHOLD'73 is an interactive web experience exploring the themes of Bob Dylan's "Knockin' on Heaven's Door" through a nostalgic 1973 desk. It bridges the gap between the present and the past, using Generative AI to translate human emotions into historical artifacts.

The user arrives at a train window looking out at 1973. They sit at a desk, write anything on their mind, and send it back in time — where AI transforms it into a Western Union telegram and a period photograph, both stored in a growing archive of transmissions.

---

## Features

- **Typewriter Interface** — A minimalist, premium UI where users transmit messages to 1973 with physical sound effects.
- **The Mirror of '73 (Mini-Game)** — A 5-step moral RPG hidden inside a weathered box on the desk. Every choice determines the user's alignment with either **Pat Garrett (Order)** or **Billy the Kid (Freedom)**.
- **Historical Narrative Transformation** — Modern messages are translated into 1973 Western Union telegrams using AI, with Vietnam War context injected via RAG.
- **Generative Visual Archives** — Real-time generation of vintage, grainy 1970s Polaroid memories based on user interactions.

---

## AI Implementation

| Component | Model | Role |
|---|---|---|
| Telegram Narrator | Grok 4.1 Fast (OpenRouter) | Transforms user input into a Dylan-esque 1973 telegram |
| Visual Archive | Gemini 2.5 Flash Image Preview (OpenRouter) | Generates a period photograph from the telegram's emotional content |
| Mirror RPG Engine | Static alignment logic (React) | Scores user choices and maps them to Pat Garrett or Billy the Kid |

### Technique 1 — LLM + RAG (Narrative Transformation)

The user's message is passed to Grok 4.1 Fast alongside a dynamically injected Vietnam War historical context (RAG pipeline). The model outputs a period-accurate Western Union telegram in Dylan's poetic register.

### Technique 2 — Text-to-Image (Visual Archive)

The cleaned telegram text is passed to Gemini as an image generation prompt. The model produces a candid, worn, archival-style photograph that matches the emotional tone and subject of the telegram.

---

## Prompt Library

### 1. The Telegram Narrator

**System Prompt:**
```
You are a poet-telegraphist at Western Union in 1973 America, channeling 
Bob Dylan's "Knockin' on Heaven's Door."

Transform the user's modern message into a period telegram:
— Start with: WESTERN UNION TELEGRAM, a line of dashes (────), 
  FROM: A SOUL AT THRESHOLD'73 STOP, DATE: [a 1973 date] STOP
— Use "STOP" between every sentence (authentic telegram format)
— Dylan's poetic language: thresholds, open roads, rivers, doors, rain, darkness, light
— Weave Vietnam War references naturally from the context below
— End with a Dylan-esque closing line, dashes, and: END TRANSMISSION — THRESHOLD'73
— Max 160 words. ALL CAPS throughout.

Vietnam War context:
[Dynamically injected context from RAG]
```

---

### 2. The Mirror RPG Engine

No external AI prompt is used in this section. Alignment scores are collected through `ConscienceSimulation.jsx` and mapped to static character analyses:

- **Score > 0 (Pat Garrett):** *"YOU ARE LIKELY TO BE PAT GARRETT. You carry the heavy weight of order and the deep silence of solitude."*
- **Score ≤ 0 (Billy the Kid):** *"YOU ARE LIKELY TO BE BILLY THE KID. Your soul remains untamed, even as the sky falls down."*

---

### 3. The Visual Archive

**Image Prompt:**
```
Generate ONE portrait-oriented 4:5 vintage photograph print, like a small 
old family photo taken with a 1960s or early-1970s consumer camera, then 
scanned from a worn album. The whole output should feel like a physical 
archival photo print, not a cinematic still.

Interpret this telegram as the source of the image subject and scene:
[Injected scene text from telegram]

Choose the main subject from the telegram context. Let the people vary 
naturally: women, men, children, elders, friends, families, neighbors, 
workers, travelers, students, musicians, or no people at all. Do not 
default to a man, do not default to soldiers, and do not default to a couple.

Show soldiers, uniforms, weapons, or military vehicles only when the telegram 
explicitly suggests war, troops, combat, barracks, departure, or military service.

The subject, mood, setting, clothing, props, weather, and body language must 
match the telegram's words and emotional tone. Keep every human and object 
historically plausible for circa 1973.

Critical visual style: 4:5 vertical aspect ratio; black-and-white or heavily 
faded muted color; low dynamic range; slightly soft focus; box-camera/Instamatic 
feeling; visible film grain; dust specks; scratches; age stains; uneven exposure; 
slight lens blur; candid amateur framing. Include the photo paper itself inside 
the generated image: cream/off-white border around the picture, yellowed worn 
corners, deckled or scalloped edges, subtle album wear, maybe small black 
photo-corner marks at the edges.

Avoid modern AI glamour. Do not make a wide landscape image, postcard, telegram, 
poster, collage, album page with multiple photos, cinematic movie scene, glossy 
studio portrait, illustration, painting, or graphic design. No readable words, 
no captions, no signage as a focus, no modern cars, no modern clothing, no 
forced man-and-woman couple.
```

---

## Tech Stack

- **Core Framework:** Vite + React 19, Framer Motion
- **Styling:** Vanilla CSS + Tailwind CSS
- **API:** OpenRouter (Grok 4.1 Fast + Gemini 2.5 Flash Image Preview)
- **Deployment:** Vercel

---

## Installation

```bash
# Clone the repository
git clone https://github.com/sabi477/threshold73
cd threshold73

# Install dependencies
npm install

# Add your API key
# Create a .env file:
VITE_OPENROUTER_API_KEY=your_key_here

# Run locally
npm run dev
```

---

## Academic Integrity

All AI tools, models, and APIs used in this project are listed above. The creative vision, prompt engineering, architectural decisions, and philosophical framework are the author's own. AI generated material; the author curated, directed, and gave it meaning.

All source code is available in the repository linked above. Every component of the pipeline can be explained and demonstrated during the exhibition.

*CSE 358 Introduction to Artificial Intelligence — Spring 2025–2026*
