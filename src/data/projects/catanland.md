---
title: "Catanland"
description: "3D low-poly hexagonal strategy board game diorama with a deterministic game-core engine, custom Dev Studio tooling, and Blender 5.3 MCP asset pipeline."
pubDate: 2026-12-25
previewImage: "/projects/catanland-preview.webp"
previewAlt: "Catanland 3D low-poly island diorama preview"
repoUrl: "https://github.com/altobellidardo/catanland"
tags: ["Three.js", "React Three Fiber", "Bun", "TypeScript", "Blender MCP"]
category: "3D & Tooling"
order: 4
featured: true
---

## Overview

Catanland is a non-commercial, experimental 3D web prototype conceived as a living low-poly hexagonal island diorama (sailing boats, grazing sheep, spinning mills, visual trading).

> **Note:** Personal, non-commercial study project. Not affiliated with or endorsed by Catan GmbH or Kosmos.

## Engineering Highlights

- **Decoupled Deterministic Engine (`packages/game-core`):** Pure TypeScript topology (19/54/72 hex grid), seeded PRNG, and serializable state machine with zero UI or 3D dependencies — ready for authoritative multiplayer sync.
- **Internal Tooling (`tools/dev-studio`):** Dedicated Dev Studio to inspect `.glb` assets, references, animations, and FPS, plus `tools/sync-models.ts` for automated asset syncing.
- **3D Pipeline:** Built with **Blender 5.3** (via Blender Lab MCP), flat shading, glTF pivots normalized, and documented triangle budgets (`docs/ASSETS.md`).
- **Rendering Performance:** On-demand shadow baking and `AdaptiveDpr` running on React 19, React Three Fiber 9, Three.js, Tailwind CSS v4, and Vite 6.

## Architecture

![Catanland 3D engine and Blender MCP asset pipeline diagram](/projects/catanland-architecture.svg)

## Trade-offs & Key Decisions

- **Pure deterministic `game-core` over rules inside React/Three.js:** Adds explicit contract plumbing via `packages/shared`, but guarantees seeded reproducibility and keeps the door open for authoritative WebSocket multiplayer without rewriting rules.
- **On-demand shadow baking & `AdaptiveDpr` over fixed max fidelity:** Trades minor visual softening on weaker GPUs for consistent frame rates across desktop and mobile browsers.
