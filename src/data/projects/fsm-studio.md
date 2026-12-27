---
title: "FSM-studio"
description: "Visual editor to design, validate, minimize, and simulate Moore finite state machines directly in the browser."
pubDate: 2026-12-10
previewImage: "/projects/fsm-studio-preview.webp"
previewAlt: "FSM-studio live editor screenshot"
repoUrl: "https://github.com/altobellidardo/FSM-studio"
demoUrl: "https://moore-studio.pages.dev/"
tags: ["JavaScript", "FSM", "Canvas", "Cloudflare Pages"]
category: "Web"
order: 7
featured: false
---

## Overview

FSM-studio is a browser-based visual editor for designing, validating, and simulating Moore machines with no installation required.

## Key Features

- **Visual Canvas:** States, transitions, outputs, annotations, subdiagrams, zoom, minimap, smart guides, grid, and presentation mode.
- **Alphabet & Transitions:** Define Σ with individual symbols or ranges such as `0-9` and `a-c`.
- **Validation & Minimization:** Checks determinism, initial state, missing transitions, reachability, references, and minimizes deterministic Moore machines.
- **Simulation & Export:** Simulate input words step-by-step, import `.moore.json` projects, and export diagrams or tables.
- **Quality Tooling:** Built with Bun, Biome, unit tests, and E2E browser tests.

## Architecture

![FSM-studio client-side architecture diagram](/projects/fsm-studio-architecture.svg)
