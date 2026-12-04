# Design Pro Craft Rules & Audit Reference

This reference defines the 14 strict craft rules enforced during both **Build Mode** and **Audit Mode**, extending `gemini-frontend-design` and companion scanner `kill-ai-slop`.

## 1. Zero Monospace Fonts (`no-mono-font`)

- **Flagged:** `font-mono`, `JetBrains_Mono`, `Geist_Mono`, `Fira_Code`, `IBM_Plex_Mono`, `Roboto_Mono`, `Source_Code_Pro`, `--font-mono`, `ui-monospace`, `monospace`.
- **Why:** Monospace labels, numbers, badges, IDs, or mottos read like a generic developer template.
- **Fix:** Use one clean sans family (for Korean UI, `Pretendard Variable`) across all copy and numbers.
- **Only Exception:** Genuine source-code blocks (`<pre><code>`) or developer terminal output.

## 2. Zero Tracking Spans & Zero JSX `tracking-*` (`no-tracking-span`, `no-tracking-class`)

- **Flagged:**
  - Any `<span>` carrying a `tracking-*` utility (single-line or multi-line JSX).
  - Any `tracking-tighter`, `tracking-tight`, `tracking-normal`, `tracking-wide`, `tracking-wider`, `tracking-widest`, or `tracking-[...]` class scattered across JSX/HTML.
- **Why:** Tracked-out labels and `<span>` tags mimic generic SaaS templates and degrade Korean optical rhythm.
- **Fix:** Remove `tracking-*` utilities from JSX completely. Apply subtle optical kerning only in global CSS on semantic selectors (`h1, h2, h3 { letter-spacing: -0.025em; }` and `.metric-figure { letter-spacing: -0.035em; }`).

## 3. 100% Shadowless Flat Matte Surfaces (`shadowless`, `no-glassmorphism`)

- **Flagged:** Tailwind `shadow`, `shadow-2xs` through `shadow-2xl`, `shadow-inner`, `shadow-[...]`, `drop-shadow*`, CSS `box-shadow` (excluding explicit `shadow-none`), and `backdrop-blur*`.
- **Common Leakage Points:** Third-party UI primitives (`Dialog`, `Select`, `Popover`, `DropdownMenu`), floating headers, active segmented tab pills, and image overlays.
- **Fix:** Strip all shadows and blur completely. Separate layers using flat matte surface luminance contrast (`#F7F8FA` canvas, `#FFFFFF` primary surface, `#EEF0F4` subtle surface, `#0E1015` dark contrast stage), hairline `1px` borders (`border-black/[0.06]` to `border-black/[0.12]`), and solid backdrop dimming (`bg-[#111318]/40`).

## 4. Tight Proportional Numerals (`no-loose-tabular-nums`, `no-spaced-ratio`)

- **Flagged:**
  - `tabular-nums` outside genuine multi-row data tables.
  - Spaced numeric ratios such as `1 / 4` or `{index + 1} / {total}`.
- **Why:** `tabular-nums` forces every digit (`1`, `.`, `-`, `%`) into a monospace-width advance box, making display metrics (`0.01%`, `100%`, `142%`) and IDs look awkwardly spread apart.
- **Fix:** Enable proportional numerals globally on `body` (`font-variant-numeric: proportional-nums; font-feature-settings: "pnum" on, "kern" on;`), apply `.metric-figure { letter-spacing: -0.035em; }` to display figures and IDs, and render ratios tightly (`1/4`).
- **Only Exception:** Multi-row aligned numeric table columns (`<td>`).

## 5. Zero Interpunct / Middot Separators (`no-interpunct-separator`)

- **Flagged:** Middle dots and inline bullet separators (`·`, `•`, `・`, `∙`, `‧`) placed inside labels, category lines, headers, or footers (`사막 지역 · 특수 운송`, `ABYDOS · 특수물류`, `01 · ORIGIN`).
- **Why:** Gluing metadata with middots is a mechanical shortcut that clutters typography.
- **Fix:** Write one natural Korean phrase (`사막 지역 특수 운송`) or separate values cleanly as flex siblings (`gap-2`) with ink contrast (`#111318` primary + `#686E78` muted).

## 6. Plump Tactile Pill & Segmented Tab Buttons (`no-skinny-tabs`)

- **Flagged:** Height locks on horizontal tabs (`group-data-horizontal/tabs:h-6/7/8`, `h-[calc(100%-1px)]`) that flatten active tab pills into thin strips.
- **Why:** In Tailwind v4, `group-data-horizontal/tabs:h-8` overrides plain `h-auto` by selector specificity, crushing segmented tab pills to `~20px` height.
- **Fix:** Strip `h-8` and `h-[calc(100%-1px)]` from `tabs.tsx`. Give segmented tab buttons `min-h-12 px-6 py-3` (or `px-7 py-3`, `text-[15px]`) inside a `p-2` capsule track, and give toggle pills at least `min-h-11 px-5 py-2.5`.

## 7. Soft Rounded Geometry & Control-Only `rounded-full`

- **Concentric Scale:**
  - Hero & large visual stages: `rounded-[32px]` to `rounded-[36px]`
  - Bento cards & dialogs: `rounded-3xl` (`24px`)
  - Sub-cards & step items: `rounded-2xl` (`16px`)
  - Inputs & selects: `rounded-xl` (`12px`)
  - Interactive controls (buttons, floating nav bar, tabs, toggles): `rounded-full`
- **No Decorative Pill Spam:** Never wrap non-interactive metadata, region names, or static status text in `rounded-full` capsules; express them with clean typography, weight, and ink contrast instead.

## 8. Plain Everyday Korean Copy (`plain-korean-jargon`)

Flag and rewrite stiff Sino-Korean jargon, bureaucratic or military phrasing, literal English translationese, and unnecessary foreign UI chrome:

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

## 9. Core Anti-Slop Structural Hygiene

- **`no-kicker-ordinal`:** Start every section directly with `<h1>` or `<h2>` (zero `01 · ORIGIN` ordinals or ALL-CAPS eyebrow labels; number only genuine ordered process steps like `1단계`~`4단계`).
- **`no-pulsing-dot`:** Zero `animate-pulse` dots on static marketing text or receipts.
- **`no-springy-hover`:** Zero `hover:-translate-y-*`, `hover:scale-*`, or `transition-all`. Use explicit `transition-colors duration-200`.
- **`no-default-ai-font`:** Avoid defaulting to `Inter`, `Geist`, or `Space Grotesk`; use `Pretendard Variable` for crisp Korean + Latin harmony.
- **Manual structural triage:** Confirm zero cards nested inside cards (group inside one surface with whitespace or `1px` hairlines), zero fabricated 3-column KPI stat boxes, zero gradients/neon glows/UI emojis, and `<= 30%` text density on showcase layouts.
