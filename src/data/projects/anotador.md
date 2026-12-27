---
title: "Anotador"
description: "Offline-first PWA score tracker for classic Argentine card games (Truco, Berenjena, Pedro, Chinchón, Chancho va!)."
pubDate: 2026-12-19
previewImage: "/projects/anotador-preview.webp"
previewAlt: "Anotador live PWA screenshot"
repoUrl: "https://github.com/altobellidardo/anotador"
demoUrl: "https://anotador-ochre.vercel.app"
tags: ["TypeScript", "Next.js 16", "PWA", "Zustand"]
category: "Web"
order: 8
featured: false
---

## Overview

Anotador is an installable, offline-first Progressive Web App for tracking scores in card games: Truco, Berenjena, Pedro, Chinchón, and Chancho va!.

## Key Features

- **Offline-First PWA:** Manual service worker (`sw.js`) and web manifest with generated 192/512 icons.
- **Persistent State:** Zustand stores with `persist` in `localStorage` so matches survive reloads and offline play.
- **Modern Stack:** Next.js 16 (App Router), React 19, strict TypeScript, Tailwind CSS v4, and shadcn/ui.

## Architecture

![Anotador offline-first PWA architecture diagram](/projects/anotador-architecture.svg)
