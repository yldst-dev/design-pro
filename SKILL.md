---
name: strict-deslop
description: >-
  Opinionated companion skill to kill-ai-slop that audits and removes generic AI UI slop
  plus strict personal craft violations: zero monospace fonts, zero tracking-styled spans
  or JSX tracking-* utilities, 100% shadowless surfaces, tight proportional numerals
  instead of loose tabular-nums or spaced ratios, plump tactile segmented tabs and pill
  buttons, zero interpunct or middot separators (·, •, ・), and plain everyday Korean copy
  free of stiff jargon or translationese. Depends on kill-ai-slop. Use when auditing,
  verifying, or cleaning a web interface against strict shadowless, zero-mono,
  zero-middot, plain-Korean standards.
metadata:
  version: "1.1.0"
  license: MIT
  dependencies:
    - kill-ai-slop
---

# Strict De-Slop

Opinionated companion skill built on top of **`kill-ai-slop`**. It combines the 35-tell base audit from `kill-ai-slop` with strict visual, typographic, and plain-Korean copy rules.

## Required Dependency

This skill depends on **`kill-ai-slop`** (`https://github.com/yetone/kill-ai-slop`).

- Load and apply `kill-ai-slop` (`SKILL.md`, `references/taxonomy.md`, `references/fixes.md`) alongside this skill whenever running a full audit.
- The bundled scanner [scripts/audit.mjs](./scripts/audit.mjs) automatically locates and executes `kill-ai-slop/scripts/scan.mjs` from standard Agent Skills directories (`~/.gemini/config/skills/kill-ai-slop`, `~/.claude/skills/kill-ai-slop`, `~/.agents/skills/kill-ai-slop`, or sibling `../kill-ai-slop`) before running the 14 strict checks below.

## Strict Craft Standards

1. **Zero Monospace Fonts (`no-mono-font`):** Never load or apply monospace fonts (`font-mono`, `JetBrains_Mono`, `Geist_Mono`, `Fira_Code`, `IBM_Plex_Mono`, `--font-mono`, `monospace`) outside genuine code editors or terminal blocks.
2. **Zero Tracking Spans & Zero JSX `tracking-*` (`no-tracking-span`, `no-tracking-class`):** Never put `tracking-*` classes on `<span>` elements, and avoid `tracking-*` utilities across JSX labels, kickers, badges, and text. Keep optical kerning cleanly in global CSS (`h1, h2, h3` and `.metric-figure`).
3. **100% Shadowless Design (`shadowless`):** Zero `shadow`, `shadow-*`, `drop-shadow*`, or `box-shadow` anywhere, including dialogs, dropdowns, floating headers, and active tabs. Separate layers with surface tone contrast (`#F7F8FA` / `#FFFFFF` / `#EEF0F4`), hairline `1px` borders, and matte backdrop dimming.
4. **Tight Proportional Numerals (`no-loose-tabular-nums`, `no-spaced-ratio`):** Never apply `tabular-nums` to display metrics, card numbers, ratios, counters, or IDs outside multi-row data tables (`tabular-nums` forces monospace-wide spacing on `1`, `.`, `%`). Use `proportional-nums` (`"pnum" on, "kern" on`) with tight optical spacing (`-0.03em` to `-0.035em`) via CSS, and write compact ratios without spaces around slashes (`1/4`, not `1 / 4`).
5. **Zero Interpunct / Middot Separators (`no-interpunct-separator`):** Never glue two labels together with middot or bullet characters (`·`, `•`, `・`, `∙`, `‧`), such as `사막 지역 · 특수 운송` or `ABYDOS · 특수물류`. Express metadata as a natural plain phrase (`사막 지역 특수 운송`) or separate elements with layout spacing (`gap-2`) and typographic weight/color contrast.
6. **Plump Tactile Pill & Segmented Tab Buttons (`no-skinny-tabs`):** Never ship wafer-thin segmented tab triggers (`group-data-horizontal/tabs:h-8`, `h-[calc(100%-1px)]`, or tight `py-1` pills). Give segmented tab triggers and pill toggles generous vertical body (`min-h-11` to `min-h-12`, `py-2.5` to `py-3`, `px-6` to `px-7`).
7. **Plain Everyday Korean Copy (`plain-korean-jargon`):** Replace stiff Sino-Korean jargon, military or bureaucratic phrasing, literal English translationese, and unnecessary foreign UI labels with plain everyday Korean a first-time visitor understands in one read.
8. **Core Anti-Slop Structure (`no-glassmorphism`, `no-pulsing-dot`, `no-kicker-ordinal`, `no-springy-hover`, `no-default-ai-font`):** Start sections directly with `<h1>` or `<h2>` (zero eyebrow kickers and zero decorative `01/02` ordinals). Remove `backdrop-blur`, `animate-pulse` dots, decorative `rounded-full` pills on non-interactive text, cards nested inside cards, unnested concentric corners, fabricated stat rows, `hover:-translate-y-*` lifts, `transition-all`, and default AI fonts (`Geist`, `Inter`, `Space Grotesk`).

Full rule definitions and replacement tables live in [references/rules.md](./references/rules.md).

## Workflow

### 1. Run Combined Automated Scan

Run the bundled scanner, which chains `kill-ai-slop` (when installed) and all 14 strict rules:

```bash
node ~/.gemini/config/skills/strict-deslop/scripts/audit.mjs <src-dir>
```

Useful flags:

- `--json` — print machine-readable JSON output
- `--kill-ai-slop=<path>` — point explicitly to `kill-ai-slop/scripts/scan.mjs`
- `--skip-companion` — run only the 14 strict rules without invoking `kill-ai-slop`
- `--self-test` — verify all 14 automated rules against built-in fixtures

### 2. Perform Manual Structural & Copy Triage

Open every flagged file and verify items static scanning cannot judge alone:

- **Companion triage (`kill-ai-slop`):** Separate real slop from intentional choices (for example, genuine interactive `rounded-full` buttons vs decorative pill spam).
- **Tab & pill proportions:** Confirm segmented tab buttons and toggle pills render plump (`>= 44px` tall on desktop) inside their outer capsule track.
- **Numeric tightness:** Inspect rendered metrics (`0.01%`, `100%`, `142%`, `1/4`) to confirm digits sit tightly without monospace-like gaps.
- **Middot-free metadata:** Confirm category labels, card headers, and footers read naturally without `·` or `•` connectors.
- **Plain-Korean read-through:** Read every headline, label, modal, and error message aloud; simplify any phrase an outsider has to re-read.

### 3. Report Before Editing (Audit Requests)

When asked to inspect or verify, group confirmed `file:line` hits by rule, state why each fails, propose the clean fix, and wait for approval before modifying files. When explicitly asked to fix everything, proceed directly to Step 4.

### 4. Remediate & Re-Verify

1. Fix shared tokens and UI primitives (`globals.css`, `layout.tsx`, `tabs.tsx`, `dialog.tsx`, `select.tsx`) first, then page sections and copy data.
2. Re-run `node ~/.gemini/config/skills/strict-deslop/scripts/audit.mjs <src-dir>` and confirm `PASS: 0 strict violations detected.` (exit code `0`) and zero confirmed `kill-ai-slop` issues.
3. Run the project's typecheck, lint, and production build, and inspect rendered desktop and mobile screenshots when a browser tool is available.
