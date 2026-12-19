---
title: "Anotador"
description: "Offline-first PWA score tracker for classic Argentine card games (Truco, Berenjena, Pedro, Chinchón, Chancho va!)."
pubDate: 2026-12-19
tags: ["TypeScript", "Next.js 16", "PWA", "Zustand"]
featured: false
---

## Overview

Anotador is an installable, offline-first Progressive Web App for tracking scores in card games: Truco, Berenjena, Pedro, Chinchón, and Chancho va!.

## Key Features

- **Offline-First PWA:** Manual service worker (`sw.js`) and web manifest with generated 192/512 icons.
- **Persistent State:** Zustand stores with `persist` in `localStorage` so matches survive reloads and offline play.
- **Modern Stack:** Next.js 16 (App Router), React 19, strict TypeScript, Tailwind CSS v4, and shadcn/ui.

## Links

- **Live Demo**: [https://anotador-ochre.vercel.app](https://anotador-ochre.vercel.app)
- **Repository**: [https://github.com/altobellidardo/anotador](https://github.com/altobellidardo/anotador)
