---
title: "Cuty"
description: "Windows-first, ultra-low-resource desktop launcher built 100% in Rust with GPUI and Hexagonal Architecture."
pubDate: 2026-12-17
previewImage: "/projects/cuty-preview.webp"
previewAlt: "Cuty desktop launcher running on Windows"
repoUrl: "https://github.com/altobellidardo/cuty"
tags: ["Rust", "GPUI", "Windows", "Hexagonal Arch"]
category: "Rust"
order: 3
featured: true
---

## Overview

Cuty is a Windows-first, ultra-low-resource desktop launcher built 100% in Rust with [GPUI](https://www.gpui.rs/) and Hexagonal Architecture. It stays resident in the Windows system tray and opens instantaneously via `Alt+Space`.

## Key Features

- **App Launcher:** Fuzzy search with matched-character highlighting, frecency ranking, cached `.ico` icons, and Win32 STA launch (`ShellExecuteExW`).
- **Context Actions:** `Tab` actions including Run as Administrator, Open File Location, and Copy Path.
- **Custom Quicklinks:** Create, edit, and delete Folder & Web Link shortcuts directly inside Cuty with aliases and native Windows folder picker (`Ctrl+O`).
- **System Tray & Customization:** Configurable themes, window size, global hotkey, dimmed backdrop, glass opacity (`40%–100%`), and Windows startup toggle.

## Architecture

![Cuty hexagonal architecture diagram](/projects/cuty-architecture.webp)

## Trade-offs & Key Decisions

- **Hexagonal Architecture over a monolithic app:** More initial wiring, but isolates fuzzy ranking, frecency, and quicklinks from Win32 and GPUI internals so logic stays modular and testable.
- **Rust + GPUI over Electron/web wrappers:** Steeper UI learning curve in exchange for instant `Alt+Space` launch and very low idle memory in the Windows system tray.
