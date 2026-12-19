---
title: "gpui-scroll"
description: "Batteries-included smooth scrolling, overlay scrollbars, and variable-height virtualization for GPUI — published on crates.io with live WASM demos."
pubDate: 2026-12-10
tags: ["Rust", "GPUI", "WASM", "crates.io", "Open Source"]
featured: true
---

## Overview

`gpui-scroll` (`v1.0.0`) is an open-source Rust crate providing smooth scrolling, overlay scrollbars, and variable-height virtualization for [GPUI](https://www.gpui.rs/), with `#![forbid(unsafe_code)]` and SemVer-stable builders.

## Highlights

- **Variable-Height Virtualization:** Single-pass `f64` Fenwick tree virtualization (`44.8 ns` on 1M rows).
- **Zero-CPU Auto-Hide & Native Polish:** Window-level thumb drag capture, timer-backed auto-hide, custom `.render_thumb(...)`, wired `.latching(true)`, and batched `paint_quad` scrollbar markers.
- **Performance & Accessibility:** `TimelineCache` + `ViewTimeline::is_visible()` culling, `prefers-reduced-motion`, opt-in `direct_pixel_scroll`, and HiDPI physical pixel snapping.
- **Live WASM Demos:** Deployed directly on Cloudflare Workers.

## Links

- **Live WASM Demo**: [https://gpui-scroll.altobellidardo.workers.dev](https://gpui-scroll.altobellidardo.workers.dev)
- **Crates.io**: [https://crates.io/crates/gpui-scroll](https://crates.io/crates/gpui-scroll)
- **Repository**: [https://github.com/altobellidardo/gpui-scroll](https://github.com/altobellidardo/gpui-scroll)
