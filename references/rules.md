# Strict De-Slop Rule Reference

This reference extends **`kill-ai-slop`** (`references/taxonomy.md`) with 14 strict automated checks and plain-Korean craft standards.

## 0. Companion Dependency (`kill-ai-slop`)

Always keep `kill-ai-slop` installed alongside `strict-deslop` so the full 35-tell base taxonomy (gradients, gradient-clip headings, warm beige wash, default semantic rainbow, one-hue status boxes, serif-italic emphasis, left-border callouts, icon tiles, borders dying at corners, wobbling spinners, etc.) runs together with the strict rules below.

## 1. Zero Monospace Fonts (`no-mono-font`)

- **Flagged:** `font-mono`, `JetBrains_Mono`, `Geist_Mono`, `Fira_Code`, `IBM_Plex_Mono`, `Roboto_Mono`, `Source_Code_Pro`, `--font-mono`, `ui-monospace`, `monospace`.
- **Why:** Using monospace for labels, numbers, badges, IDs, or mottos is a generic developer-template tic.
- **Fix:** Use one clean sans family (for Korean UI, `Pretendard Variable`) across all copy and numbers.
- **Only Exception:** Genuine source-code blocks (`<pre><code>`) or terminal output.

## 2. Zero Tracking Spans & Zero JSX `tracking-*` (`no-tracking-span`, `no-tracking-class`)

- **Flagged:**
  - Any `<span>` carrying a `tracking-*` utility (single-line or multi-line JSX).
  - Any `tracking-tighter`, `tracking-tight`, `tracking-normal`, `tracking-wide`, `tracking-wider`, `tracking-widest`, or `tracking-[...]` class scattered across JSX/HTML.
- **Why:** Letter-spaced `<span>` elements and tracked-out labels mimic generic SaaS templates and break Korean optical rhythm.
- **Fix:** Remove `tracking-*` utilities from JSX completely. Apply subtle optical letter-spacing only in global CSS on semantic selectors (`h1, h2, h3` and `.metric-figure`).

## 3. 100% Shadowless Surfaces (`shadowless`)

- **Flagged:** Tailwind `shadow`, `shadow-2xs` through `shadow-2xl`, `shadow-inner`, `shadow-[...]`, `drop-shadow*`, and CSS `box-shadow` (excluding explicit `shadow-none`).
- **Common Leakage Points:** Third-party UI primitives (`Dialog`, `Select`, `Popover`, `DropdownMenu`), floating headers, and active segmented tab pills.
- **Fix:** Strip all shadows. Separate layers with surface luminance contrast (`#F7F8FA` canvas, `#FFFFFF` primary surface, `#EEF0F4` subtle surface), hairline `1px` borders (`border-black/[0.08]` to `border-black/[0.12]`), and matte backdrop dimming (`bg-[#111318]/40`).

## 4. Tight Proportional Numerals (`no-loose-tabular-nums`, `no-spaced-ratio`)

- **Flagged:**
  - `tabular-nums` outside genuine multi-row data tables.
  - Loose spaced numeric ratios such as `1 / 4` or `{index + 1} / {total}`.
- **Why:** `tabular-nums` forces every digit (`1`, `.`, `-`, `%`) into a wide monospace-width cell, making display metrics (`0.01%`, `100%`, `142%`) and IDs look awkwardly spread apart.
- **Fix:** Enable proportional numerals globally on `body` (`font-variant-numeric: proportional-nums; font-feature-settings: "pnum" on, "kern" on;`), apply `.metric-figure { letter-spacing: -0.035em; }` to display figures and codes, and render ratios tightly (`1/4`).
- **Only Exception:** Multi-row aligned numeric table columns (`<td>`).

## 5. Zero Interpunct / Middot Separators (`no-interpunct-separator`)

- **Flagged:** Middle dots and inline bullet separators (`·`, `•`, `・`, `∙`, `‧`) placed inside labels, category badges, headers, or footers (for example, `사막 지역 · 특수 운송`, `ABYDOS · 특수물류`, `01 · ORIGIN`).
- **Why:** Concatenating unrelated metadata with middots is a mechanical template shortcut that adds visual noise and breaks natural reading flow.
- **Fix:**
  - Combine naturally into plain Korean (`사막 지역 특수 운송`, `국경 통관 위험 차단`), or
  - Render separate elements spaced cleanly with flexbox `gap` and clear color/weight contrast instead of inserting punctuation glyphs.

## 6. Plump Tactile Pill & Segmented Tab Buttons (`no-skinny-tabs`)

- **Flagged:** Height locks on horizontal tabs (`group-data-horizontal/tabs:h-6/7/8`, `h-[calc(100%-1px)]`) that squish active tab pills into wafer-thin strips.
- **Why:** In Tailwind v4, `group-data-horizontal/tabs:h-8` overrides plain `h-auto` due to higher selector specificity, flattening segmented tab pills inside their outer capsule track.
- **Fix:** Remove `h-8` and `h-[calc(100%-1px)]` locks from `tabs.tsx`. Give segmented tab buttons `min-h-12 px-6 py-3` (or `px-7 py-3`, `text-[15px]`) inside a `p-2` outer track, and give pill toggles at least `min-h-11 px-5 py-2.5`.

## 7. Plain Everyday Korean Copy (`plain-korean-jargon`)

Flag and rewrite stiff Sino-Korean jargon, bureaucratic or military phrasing, literal English translationese, and unnecessary foreign UI labels:

| Stiff / Unfamiliar Pattern | Plain Everyday Korean Replacement |
| --- | --- |
| 프로토콜 / 레코드 | 일하는 방식 / 해결 사례 |
| 예외 마비율 / 판단 보류율 | 계획 차질 / 짐작 제외 |
| 현장 실측 / 추측성 보고 | 현장 직접 확인 / 짐작 보고 |
| 비정규 보급망 / 대체 라인 가설 | 새 운송 경로 / 우회 경로 구축 |
| 역설계 / 잉여 자산 / 수요처 직결 | 직접 분석 / 남은 장비 / 필요한 곳 연결 |
| 초동 대응 / 직통 회선 / 회신 | 첫 출동 / 연락처 / 연락 |
| 원시 데이터 / 팩트 / 시스템 이식 | 현장 기록 / 확인한 사실 / 재발 방지 정착 |
| 과업의 무게 / 정제된 보고서 / 비식별 관리 | 맡은 일의 무게 / 정리된 문서 / 익명 코드 관리 |
| 사막화 권역 / 폐선로 지반 / 쇄빙 바지선 | 모래폭풍 사막 / 옛 철길 지반 / 얼음 깨는 배 |
| ORIGIN / DIVISIONS / PROTOCOL / STAGE / RECEIPT ID / DISPATCH INTAKE | 불필요한 영문 키커 제거, 필요한 항목은 `접수 번호` 등 한국어 사용 |

## 8. Core Anti-Slop Structural Rules

- **`no-kicker-ordinal`:** Remove `01 · ORIGIN`, `02 / FEATURES`, and ALL-CAPS eyebrow labels above headings. Only number steps that form a genuine ordered sequence (`1단계`~`4단계`).
- **`no-glassmorphism`:** Remove `backdrop-blur-*`; use solid opaque surfaces (`bg-white`, `bg-[#F7F8FA]`) with hairline borders.
- **`no-pulsing-dot`:** Remove `animate-pulse` dots on static marketing text or receipts.
- **`no-springy-hover`:** Remove `hover:-translate-y-*`, `hover:scale-*`, and `transition-all`. Use explicit `transition-colors duration-200`.
- **`no-default-ai-font`:** Avoid defaulting to `Inter`, `Geist`, or `Space Grotesk` when a tailored Korean sans (`Pretendard Variable`) handles Korean and Latin cleanly.
- **Manual checks:** Eliminate decorative `rounded-full` pills on non-interactive text, cards nested inside cards, unnested corner radii, and unverified 3-column stat rows.
