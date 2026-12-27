---
title: "AeroEve"
description: "AI Travel Planner & Flight Price Radar built for the eve Builder Challenge using eve, Next.js, and multi-agent workflows."
pubDate: 2026-12-07
previewImage: "/projects/aeroeve-preview.webp"
previewAlt: "AeroEve live app screenshot"
repoUrl: "https://github.com/altobellidardo/aeroeve"
demoUrl: "https://aeroeve.vercel.app"
tags: ["TypeScript", "Next.js", "AI Agents", "eve"]
category: "AI"
order: 5
featured: false
---

## Overview

AeroEve is an AI Travel Planner and Flight Price Radar built for the **eve Builder Challenge** using **eve** and **Next.js** on a 100% free stack.

## Key Features

- **Flight Price Radar:** Compares total flight cost (including checked baggage) against a 14-day trend and tracks watched routes in durable state (`defineState`).
- **Dual Free Flight Provider:** Works out of the box with zero API keys and switches to Travelpayouts / Aviasales Live Data API when configured.
- **Specialist Subagent:** Delegates multi-day itinerary design to a dedicated `itinerary_architect` subagent organized by walkable neighborhoods.
- **Deterministic Budget Auditor:** Verifies flights, baggage, lodging, daily food/transit, activities, and a 10% buffer.
- **Human-in-the-Loop Approval:** Pauses durably for explicit approval before locking a flight and exporting `.ics` calendar and `.md` itinerary files.

## Architecture

![AeroEve multi-agent AI architecture diagram](/projects/aeroeve-architecture.svg)
