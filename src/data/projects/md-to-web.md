---
title: "Md to Web"
description: "Self-hosted Markdown publishing platform with Passkey auth, revocable API keys, SKILL.md for AI agents, dynamic OG cards, hardened Docker/Caddy infra, and Prometheus metrics."
pubDate: 2026-12-27
previewImage: "/projects/md-to-web-preview.webp"
previewAlt: "md-to-web editorial split editor cover"
repoUrl: "https://github.com/altobellidardo/md-to-web"
demoUrl: "https://altobelli.qzz.io"
tags: ["Docker", "Caddy", "ElysiaJS", "Astro", "CLI", "Passkeys"]
category: "Systems & Infra"
order: 1
featured: true
---

## Overview

Md to Web is a production self-hosted publishing platform that turns Markdown files into clean, standalone web pages from the browser, terminal, or AI coding agents — deployed on a hardened Linux VPS with automatic HTTPS and zero CORS friction.

## Infrastructure & Security

- **Hardened Docker Compose:** `read_only: true` containers, `tmpfs: /tmp`, `cap_drop: ["ALL"]`, `no-new-privileges:true`, explicit CPU/memory limits, log rotation (`10m × 3`), and IPv4 `127.0.0.1` healthchecks with `depends_on: service_healthy`.
- **Caddy Reverse Proxy:** Single-domain routing (`/api/*` + web), automatic TLS, `gzip/zstd`, `-Server`, `HSTS`, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and `CSP`.
- **VPS Hardening & Verified Backups:** `scripts/harden-vps.sh` (key-only SSH, `ufw`, `fail2ban`, `unattended-upgrades`), daily consistent SQLite backups via `VACUUM INTO` + `gzip` (`7-day` retention), and `scripts/restore-test.sh` integrity drills.
- **Supply-Chain CI/CD:** GitHub Actions pinned to commit SHAs, conditional `GHCR` image builds (only changed services), and security tests.

## Observability, Agent Tooling & Product

- **Observability:** Single-line structured JSON request logs (`request_id`, `method`, `path`, `status`, `duration_ms`), Prometheus metrics at `GET /api/metrics`, and `ETag` / `Cache-Control` (`304 Not Modified`) caching on `/post/:slug` and `/api/og/*`.
- **Agent-Ready & CLI:** Single-file Bun CLI bundle via GitHub Releases (`--json`, non-interactive flags), revocable API keys (`mdw_...` in `/user`), and a portable `SKILL.md` for Claude Code, Codex, and Antigravity.
- **Features:** Dynamic `1200×630` OpenGraph PNG cards (`satori` + `@resvg/resvg-js`, disk-cached), cookie-free analytics (14-day chart + top referrers), optional TTL link expiration (`24h` / `7d` / `never`), custom readable slugs, edit flow, and AST split sync.
- **Stack (Bun monorepo):** `apps/api` (ElysiaJS + Drizzle + `bun:sqlite` WAL + Better Auth Passkey-only), `apps/web` (Astro 7.5 + React 19 + Tailwind v4), `apps/cli` (Commander + Eden Treaty).
- **Live Pages:** Public app, `/cli` install guide, and `/architecture` breakdown at [altobelli.qzz.io](https://altobelli.qzz.io).

## Architecture

![md-to-web self-hosted Docker and Caddy architecture diagram](/projects/md-to-web-architecture.svg)
