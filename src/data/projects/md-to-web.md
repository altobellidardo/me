---
title: "Md to Web"
description: "Self-hosted Markdown publishing platform with Passkey-only auth, standalone CLI binaries, hardened Docker/Caddy infra, and automated SQLite backups."
pubDate: 2026-12-26
previewImage: "/projects/md-to-web-preview.webp"
previewAlt: "md-to-web live landing page screenshot"
repoUrl: "https://github.com/altobellidardo/md-to-web"
demoUrl: "https://altobelli.qzz.io"
tags: ["Docker", "Caddy", "ElysiaJS", "Astro", "CLI", "Passkeys"]
category: "Systems & Infra"
order: 1
featured: true
---

## Overview

Md to Web is a production self-hosted publishing platform that turns Markdown files into clean, standalone web pages from the browser or terminal — deployed on a hardened Linux VPS with automatic HTTPS and zero CORS friction.

## Infrastructure & Security

- **Hardened Docker Compose:** `read_only: true` containers, `tmpfs: /tmp`, explicit CPU/memory limits, log rotation (`10m × 3`), and IPv4 `127.0.0.1` healthchecks with `depends_on: service_healthy`.
- **Caddy Reverse Proxy:** Single-domain routing (`/api/*` + web), automatic TLS, `gzip/zstd`, `-Server`, `HSTS`, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and `CSP`.
- **VPS Hardening & Backups:** `scripts/harden-vps.sh` (key-only SSH, `ufw`, `fail2ban`, `unattended-upgrades`) and daily consistent SQLite backups via `VACUUM INTO` + `gzip` (`7-day` retention).
- **Supply-Chain CI/CD:** GitHub Actions pinned to commit SHAs, conditional `GHCR` image builds (only changed services), and security tests.

## Product & Stack

- **Monorepo (Bun workspaces):** `apps/api` (ElysiaJS + Drizzle + `bun:sqlite` WAL + Better Auth Passkey-only), `apps/web` (Astro 7.5 + React 19 + Tailwind v4), `apps/cli` (Commander + Eden Treaty + `--json`).
- **Standalone CLI Binaries:** Distributed via GitHub Releases (`linux`, `darwin-x64`, etc.), with custom readable slugs, edit flow, and AST split sync.
- **Public Pages:** Dedicated `/cli` installation guide and `/architecture` breakdown live at [altobelli.qzz.io](https://altobelli.qzz.io).

## Architecture

![md-to-web self-hosted Docker and Caddy architecture diagram](/projects/md-to-web-architecture.svg)
