---
title: "Anotador"
description: "Offline-first PWA score tracker for 6 classic Argentine card & tabletop games (Truco, Berenjena, Pedro, Chinchón, Chancho va!, El Pintor)."
pubDate: 2026-12-27
previewImage: "/projects/anotador-preview.webp"
previewAlt: "Anotador live PWA screenshot"
repoUrl: "https://github.com/altobellidardo/anotador"
demoUrl: "https://anotador-ochre.vercel.app"
tags: ["TypeScript", "Next.js 16", "PWA", "Zustand", "Bun Test"]
category: "Web"
order: 8
featured: false
---

## Overview

Anotador is an installable, offline-first Progressive Web App for tracking scores across **6 games**: **Truco**, **Berenjena**, **Pedro**, **Chinchón**, **Chancho va!**, and **El Pintor**.

## Key Features

- **Offline-First PWA:** Manual service worker (`sw.js`) and web manifest with generated 192/512 icons.
- **Persistent Reusable Stores:** Shared `create-game-store.ts` factory over Zustand + `persist` (`localStorage`) with hydration hook (`use-store-hydration.ts`) so matches survive reloads and offline play.
- **Unit-Tested Game Logic:** Automated tests via `bun test` covering scoring, ranking, player handling, history, and `El Pintor` categories.
- **Modern Stack:** Next.js 16 (App Router), React 19, strict TypeScript, Tailwind CSS v4, and shadcn/ui.

## Architecture

![Anotador offline-first PWA architecture diagram](/projects/anotador-architecture.svg)
