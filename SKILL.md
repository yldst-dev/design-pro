---
name: design-pro
description: >-
  Unified Build-and-Gate frontend design skill extending gemini-frontend-design with
  strict personal craft standards and a deterministic post-build audit scanner (chaining
  kill-ai-slop CLI). Supports two modes: (1) Build Mode for visual- and motion-first brand
  showcases using Antigravity Gemini Nano Banana 3D tactile studio assets, 30% text cap,
  plump soft-rounded interactive controls, 100% shadowless flat matte surfaces, zero
  monospace fonts, zero tracking utilities, tight proportional numerals, zero middot
  separators, and plain everyday Korean copy; (2) Audit Mode to inspect and clean existing
  web UIs against all 14 automated rules plus kill-ai-slop. Use when designing, building,
  redesigning, or auditing high-craft web interfaces.
metadata:
  version: "0.1.0"
  license: MIT
  base_dependency: gemini-frontend-design
  companion_scanner: kill-ai-slop
  exclusive_build_lock: true
---

# Design Pro

A unified **Build -> Gate** frontend skill that merges tactile visual-first brand showcase creation with strict anti-slop craft enforcement, so interfaces ship clean on the first pass instead of requiring post-hoc rework.

> **Model Compatibility Notice:** This skill was tested and verified on the **Gemini 4 series**. Output quality and rule adherence on other models have not been verified and may produce unpredictable results.

## 0. Dependency Architecture & Two-Mode Isolation

`design-pro` separates **prompt-time creation** from **post-build mechanical verification** so context stays lean and rules never conflict:

- **Base Dependency (Build Mode):** `gemini-frontend-design` (`https://github.com/google-gemini/demolab/tree/main/skills/gemini-frontend-design`, installed at `~/.gemini/config/skills/gemini-frontend-design/SKILL.md`). Always read and activate it first before designing or coding a new interface, inheriting its single aesthetic direction lock, typographic restraint, Korean `word-break: keep-all`, GPU-friendly motion hygiene, and live desktop/mobile visual critique without duplicating those rules here.
- **Exclusive Build Lock:** During **Build Mode**, load **only** `gemini-frontend-design` and `design-pro`. Do **not** load `ui-ux-pro-max`, `kill-ai-slop/SKILL.md`, `anti-ui-slop`, or any other third-party UI/UX skill into prompt context.
- **Companion CLI Scanner (Gate & Audit Mode):** `kill-ai-slop` (`https://github.com/yetone/kill-ai-slop`). Never mix its prompt into Build Mode; instead, run [scripts/audit.mjs](./scripts/audit.mjs) **after** building or during **Audit Mode**, which executes all 14 strict rules and automatically chains `kill-ai-slop/scripts/scan.mjs` as a CLI verification step.

## 1. Conflict Precedence (`design-pro` Always Wins)

Whenever a default preference in `gemini-frontend-design` or a raw regex hit from `kill-ai-slop` conflicts with this skill, follow this exact precedence:

| Area | Upstream Default | `design-pro` Override (Wins) |
| --- | --- | --- |
| Surfaces & depth | Allows subtle shadows, gradients, or frosted blur | **100% shadowless flat matte surfaces** (`0` shadows, `0` `backdrop-blur`, `0` purple/cyan gradients, `0` neon glow); separate layers with tone contrast (`#F7F8FA` / `#FFFFFF` / `#EEF0F4`), hairline `1px` borders, and solid backdrop dimming |
| Rounded geometry & `slop 19` | `gemini-frontend-design` allows sharp grids; `kill-ai-slop` flags all `rounded-full` | Zero `0px` sharp corners; reserve plump **`rounded-full`** (`>= 44px` tall) strictly for **interactive controls** (buttons, segmented tabs, toggles, floating nav bar), and use concentric `rounded-xl` to `rounded-[32px]` for inputs, cards, modals, and visual stages; ban `rounded-full` pills on non-interactive text metadata |
| Numerals | `gemini-frontend-design` recommends `tabular-nums` | Use **tight proportional numerals** (`proportional-nums`, `"pnum" on, "kern" on`, `.metric-figure { letter-spacing: -0.035em; }`) and compact slash ratios (`1/4`) everywhere outside multi-row financial data tables |
| Typography & tracking | Allows monospace accents or `tracking-*` utilities | **Zero monospace fonts** outside code blocks; **zero `tracking-*` on `<span>` or JSX** (keep optical kerning cleanly in global CSS `h1, h2, h3` and `.metric-figure` only); prefer single deliberate Korean sans (`Pretendard Variable`) over default `Geist` / `Inter` |
| Imagery & icons | Allows inline SVG fallbacks or stock photography | In Build Mode, generate cohesive **Antigravity Gemini Nano Banana** 3D tactile studio renders saved locally (`public/images/`); zero external stock URLs, zero hand-coded SVG illustrations, only minimal `16px-20px` system UI icons (`lucide-react`) |
| Copy & density | Flexible editorial prose and punctuation | **<= 30% text density** in showcase builds (2-line max headlines, 1-2 short sentences, secondary detail in modals), **zero middot separators** (`·`, `•`, `・`), **zero eyebrow kickers or `01~05` ordinals**, and **plain everyday Korean** free of stiff jargon or translationese |

## 2. Mode A — Build Mode (New UI, Brand Showcase, Redesign)

Use when building a new page, landing site, or visual showcase from scratch:

1. **Step 0 — Base Load & Lock:** Read `~/.gemini/config/skills/gemini-frontend-design/SKILL.md` first and enforce the Exclusive Build Lock.
2. **Step 1 — Generate 3D Studio Assets First:** Read [references/studio-art-direction.md](./references/studio-art-direction.md). Generate the complete set of text-free, watermark-free, neon-free tactile 3D studio assets via Antigravity's built-in Gemini Nano Banana (`image-generator`) tool, inspect every generated image directly, and save locally under `public/images/<brand>/`.
3. **Step 2 — Build with Zero-Slop Craft from Line 1:** Follow [references/craft-rules.md](./references/craft-rules.md) while implementing:
   - Single flat matte palette + **one surgical accent color**; zero shadows, zero blur, zero pulsing dots, zero UI emojis.
   - `<= 30%` text density per viewport; `>= 70%` 3D visual, generous negative space, and `framer-motion` choreography (`useScroll`/`useTransform` parallax, `layoutId` sliding pills, `AnimatePresence` morphing, detail `<Dialog>` progressive disclosure under `<MotionConfig reducedMotion="user">`).
   - Plump segmented tab triggers (`min-h-12 px-6 py-3` without `h-8` / `h-[calc(100%-1px)]` locks), tight proportional numerals, zero `font-mono`, zero JSX `tracking-*`, zero middot (`·`) separators, zero nested cards, and natural everyday Korean copy.
4. **Step 3 — Mandatory Post-Build Gate & Visual Critique:**
   - Run `node ~/.gemini/config/skills/design-pro/scripts/audit.mjs <src-dir>` and resolve every strict violation (`exit 0`) plus any confirmed companion `kill-ai-slop` issue.
   - Run project typecheck, lint, and production build.
   - Inspect live desktop (`1440x900`) and mobile (`390x844`) rendered screenshots to verify 2-line headlines, plump tab height (`>= 44px`), tight numerals, zero horizontal overflow, and clean interactions.

## 3. Mode B — Audit & Clean Mode (Existing Web App)

Use when asked to verify, audit, or de-slop an existing frontend codebase:

1. **Scan:** Run `node ~/.gemini/config/skills/design-pro/scripts/audit.mjs <src-dir>` (runs all 14 strict rules and automatically invokes companion `kill-ai-slop` CLI when installed).
   - Flags: `--json`, `--kill-ai-slop=<path>`, `--skip-companion`, `--self-test`.
2. **Manual Triage:** Open flagged files and consult [references/craft-rules.md](./references/craft-rules.md) to verify non-regex checks (non-interactive pill spam, nested cards, concentric radii, tab button proportions, numeric tightness, and plain-Korean readability).
3. **Report or Fix:**
   - For audit-only requests, output grouped `file:line` findings, clear reasons, and proposed fixes before modifying code.
   - For fix requests, clean shared tokens and UI primitives (`globals.css`, `layout.tsx`, `tabs.tsx`, `dialog.tsx`, `select.tsx`) first, then page components and copy data.
4. **Verify:** Re-run `audit.mjs <src-dir>` (confirm `PASS: 0 strict violations detected.`), run typecheck/lint/build, and verify visually when a browser tool is available.

## 4. Definition of Done Gate

- [ ] **Automated Gate Passed:** `audit.mjs` exits `0` (`0` strict violations across all 14 rules) and all real `kill-ai-slop` tells are resolved.
- [ ] **100% Shadowless & Matte:** Zero `shadow*`, zero `backdrop-blur`, zero gradients/neon/pulse dots/UI emojis.
- [ ] **Zero Mono & Zero JSX Tracking:** Zero monospace fonts outside code blocks, zero `tracking-*` utilities in JSX, tight proportional numerals outside tables.
- [ ] **Tactile & Plain Korean:** Plump `>= 44px` interactive pills/tabs, zero middot (`·`) separators, zero nested cards, and everyday Korean copy understandable in one read.
- [ ] **Build & Visual Verification:** Typecheck, lint, production build, and desktop/mobile live visual inspection pass with zero console errors or horizontal overflow.
