# CodeStarter – Beginner Programming Concepts AI Chatbot

A responsive, zero-dependency static web chatbot (HTML + CSS + JavaScript) built for an Artificial Intelligence subject project. It answers **beginner-friendly programming questions** with high precision and politely declines unknown, non-coding, or advanced framework topics instead of guessing.

## Project structure
```
codestarter/
├── index.html          # Responsive app shell, sidebar, modal, Font Awesome icons
├── css/style.css       # Custom light/dark theme system, animations, mobile layout
├── js/knowledge.js     # Knowledge base (25 topics, 10 comparisons, guardrails, typos)
├── js/engine.js        # 6-stage NLP-inspired prompt matching & dialogue engine
├── js/app.js           # Zero-lag DOM renderer, syntax highlighting, UI controller
├── vercel.json         # Vercel static config
└── README.md
```

## How the AI Engine works
1. **Symbol & Text Normalization:** Preserves coding operators (`==`, `!=`, `=`, `%`, `C++`, `C#`) before cleaning punctuation.
2. **Fuzzy Typo Correction:** Uses Damerau-Levenshtein edit distance over a curated coding lexicon (e.g. `varible` → `variable`) while protecting common English words.
3. **Dual Domain Guardrails:** Blocks non-coding homonyms (*"slice of pizza"*, *"guitar string"*, *"grocery list"*) and politely declines out-of-scope advanced topics (React, Kubernetes, pointers, Big O) with beginner pivots.
4. **Comparison & Code Diagnosis:** Handles side-by-side comparisons (`=` vs `==`, `for` vs `while`) and spots beginner code mistakes such as `if x = 5:`.
5. **Weighted Confidence Gate:** Combines strong/medium/weak keyword weights with token coverage and asks for clarification when ambiguous instead of giving wrong answers.
6. **Dialogue State Memory:** Supports follow-ups (*"Explain simpler"*, *"Show another example"*, *"Quiz me"*) on the active topic.

## Run locally
1. Open the folder in VS Code and launch `index.html` with **Live Server** (or any static server / double-click `index.html`).

## Add or edit knowledge
Open `js/knowledge.js` and add or update entries in `KB` or `COMPARISONS`. Wrap code samples in `~~~python` or `~~~javascript` ... `~~~`.

## Deploy on Vercel
**Option A – Dashboard:** Push the folder to GitHub, import on [vercel.com](https://vercel.com), leave Framework Preset as **Other**, and click **Deploy**.

**Option B – CLI:**
```bash
npm i -g vercel
cd codestarter
vercel --prod
```
