---
title: "gpui-scroll"
description: "Batteries-included smooth scrolling, overlay scrollbars, and variable-height virtualization for GPUI — published on crates.io with live WASM demos."
pubDate: 2026-12-10
previewImage: "/projects/gpui-scroll-preview.webp"
previewAlt: "gpui-scroll live WASM demo screenshot"
repoUrl: "https://github.com/altobellidardo/gpui-scroll"
demoUrl: "https://gpui-scroll.altobellidardo.workers.dev"
cratesUrl: "https://crates.io/crates/gpui-scroll"
tags: ["Rust", "GPUI", "WASM", "crates.io", "Open Source"]
category: "Rust"
order: 2
featured: true
---

## Overview

`gpui-scroll` (`v2.0.0`) is an open-source Rust crate providing smooth scrolling, overlay scrollbars, and variable-height virtualization for [GPUI](https://www.gpui.rs/), with `#![forbid(unsafe_code)]` and SemVer-stable builders.

## Highlights

- **Variable-Height Virtualization:** Single-pass `f64` Fenwick tree virtualization (`44.8 ns` on 1M rows).
- **Zero-CPU Auto-Hide & Native Polish:** Window-level thumb drag capture, timer-backed auto-hide, custom `.render_thumb(...)`, wired `.latching(true)`, and batched `paint_quad` scrollbar markers.
- **Performance & Accessibility:** `TimelineCache` + `ViewTimeline::is_visible()` culling, `prefers-reduced-motion`, opt-in `direct_pixel_scroll`, and HiDPI physical pixel snapping.
- **Live WASM Demos:** Deployed directly on Cloudflare Workers.

## Architecture

![gpui-scroll crate and WASM demo architecture diagram](/projects/gpui-scroll-architecture.svg)

## Trade-offs & Key Decisions

- **`f64` Fenwick tree over linear scan:** Delivers `O(log n)` variable-height offset queries (`44.8 ns` on 1M rows) with compact memory and simpler code than a full segment tree.
- **`#![forbid(unsafe_code)]` over micro-unsafe tricks:** Guarantees memory safety across both native desktop and WASM targets, trading away a small amount of low-level tuning flexibility.
