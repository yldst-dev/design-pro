# design-pro

![design-pro cover](./assets/cover.png)

**Build -> Gate** 구조로 설계된 통합 프론트엔드 디자인·검수 Agent Skill입니다.

`gemini-frontend-design`을 제작 단계의 기반 스킬(Base Dependency)로 상속받아 하이엔드 비주얼·모션 쇼케이스를 처음부터 깔끔하게 구현하고, 완료 직후 14개 엄격 규칙과 `kill-ai-slop` CLI를 자동 실행하는 결정적 검문(Gate)으로 품질을 마감합니다.

## 핵심 특징

- **제작 모드(Build Mode):** 디자인·구현 중에는 `gemini-frontend-design`과 `design-pro`만 배타적으로 로드해 컨텍스트 충돌을 막고, Antigravity `Gemini Nano Banana` 3D 촉각적 스튜디오 에셋 생성, 30% 텍스트 밀도 제한, `framer-motion` 모션 코레오그래피, 그리고 무그림자·무모노·쉬운 한국어 기준을 첫 줄부터 적용합니다.
- **검수 모드(Audit Mode):** 기존 프로젝트에 대해 14개 자동 규칙과 `kill-ai-slop` 35개 패턴 스캐너를 한 번에 실행해 문제를 검출하고 정리합니다.
- **명확한 충돌 우선순위:** 기반 스킬과 개인 엄격 기준이 충돌하는 지점(100% 무그림자, 비례 숫자, 도톰한 캡슐 탭, 비클릭 배지 금지 등)을 우선순위 표로 단일화했습니다.

## 모델 호환성 안내

이 스킬은 **Gemini 4 시리즈**에서 동작과 결과물을 검수했습니다. 다른 모델에서는 어떤 결과를 내줄지 검증되지 않았으므로 의도와 다른 결과물이 나올 수 있습니다.

## 의존성 구조

`design-pro`는 아래 두 스킬과 함께 설치해 사용합니다.

1. **제작 기반 스킬 (`gemini-frontend-design`, 필수):** `https://github.com/google-gemini/demolab/tree/main/skills/gemini-frontend-design` — 신규 UI 제작(Build Mode) 시 가장 먼저 로드해 기본 타이포그래피 위계, GPU 친화적 모션, 데스크톱·모바일 시각 자기 검수를 상속받습니다.
2. **검문 연계 스캐너 (`kill-ai-slop`, 권장):** `https://github.com/yetone/kill-ai-slop` — 제작 중 프롬프트에는 섞지 않고, `scripts/audit.mjs` 실행 시 표준 스킬 경로(`~/.gemini/config/skills/kill-ai-slop`, `~/.claude/skills/kill-ai-slop`, `~/.agents/skills/kill-ai-slop`, `../kill-ai-slop`)에서 자동 탐색해 CLI로 함께 점검합니다.

## 설치 방법

### 1. 에이전트에 바로 설치 요청

```text
https://github.com/yldst-dev/design-pro 저장소를 design-pro 스킬로 설치해 줘.
함께 사용하는 의존 스킬이 없다면 아래 두 스킬도 같이 설치해 줘.
1) https://github.com/google-gemini/demolab/tree/main/skills/gemini-frontend-design (이름: gemini-frontend-design)
2) https://github.com/yetone/kill-ai-slop/tree/main/skill (이름: kill-ai-slop)
```

### 2. 수동 설치

`gemini-frontend-design`은 `npx skills add google-gemini/demolab --skill gemini-frontend-design`으로도 설치할 수 있으며, 세 스킬을 한 번에 수동 배치하려면 아래 명령을 실행합니다.

```bash
git clone https://github.com/yldst-dev/design-pro
git clone https://github.com/google-gemini/demolab
git clone https://github.com/yetone/kill-ai-slop

# Antigravity 글로벌 스킬 경로 예시
cp -r design-pro ~/.gemini/config/skills/design-pro
cp -r demolab/skills/gemini-frontend-design ~/.gemini/config/skills/gemini-frontend-design
cp -r kill-ai-slop/skill ~/.gemini/config/skills/kill-ai-slop

# 프로젝트 단위 스킬 경로 예시
mkdir -p .agents/skills
cp -r design-pro .agents/skills/design-pro
cp -r demolab/skills/gemini-frontend-design .agents/skills/gemini-frontend-design
cp -r kill-ai-slop/skill .agents/skills/kill-ai-slop
```

외부 npm 패키지나 별도 빌드 단계 없이 Node.js 기본 내장 모듈만으로 즉시 동작합니다.

## 사용 방법

```text
# 신규 제작 (Build Mode)
/design-pro 로 브랜드 쇼케이스 랜딩 페이지를 만들어 줘.

# 기존 UI 검수 및 정리 (Audit Mode)
/design-pro 로 현재 프로젝트 검수하고 검출된 항목을 모두 정리해 줘.
```

CLI 스캐너만 단독 실행할 수도 있습니다.

```bash
# 14개 엄격 규칙 + kill-ai-slop 연계 검사
node scripts/audit.mjs path/to/src

# JSON 출력
node scripts/audit.mjs path/to/src --json

# kill-ai-slop 경로 직접 지정
node scripts/audit.mjs path/to/src --kill-ai-slop=/path/to/kill-ai-slop/scripts/scan.mjs

# 엄격 규칙 14종만 단독 실행
node scripts/audit.mjs path/to/src --skip-companion

# 내장 자체 테스트 (14개 규칙 검증)
node scripts/audit.mjs --self-test
```

## 자동 검출 규칙 (14종)

| 규칙 ID | 검출 대상 | 개선 기준 |
| --- | --- | --- |
| `no-mono-font` | `font-mono`, `JetBrains_Mono`, `Geist_Mono`, `--font-mono`, `monospace` | 코드 블록 외 고정폭 글꼴 전면 제거, 단일 산세리프 통일 |
| `no-tracking-span` | `<span>` 요소에 직접 적용된 `tracking-*` (다중 행 포함) | `<span>`의 자간 속성 전면 제거 |
| `no-tracking-class` | JSX/HTML 전반의 `tracking-*` 유틸리티 | 광학 자간은 전역 CSS 제목 및 수치 클래스에서만 최소 제어 |
| `shadowless` | `shadow`, `shadow-*`, `drop-shadow*`, `box-shadow` | 모든 그림자 제거, 배경 톤 대비와 1px 경계선으로 구분 |
| `no-loose-tabular-nums` | 표 외 지표·카드·접수번호에 붙은 `tabular-nums` | 비례 숫자(`proportional-nums`)와 촘촘한 광학 자간 적용 |
| `no-spaced-ratio` | `1 / 4`처럼 슬래시 앞뒤로 넓게 띄운 비율 표기 | `1/4` 형태로 간격 축소 |
| `no-interpunct-separator` | `사막 지역 · 특수 운송` 등 중간점 특수기호(`·`, `•`, `・`, `∙`, `‧`) | 자연스러운 문구 또는 flexbox `gap`과 글자 톤 차이로 분리 |
| `no-skinny-tabs` | `group-data-horizontal/tabs:h-8`, `h-[calc(100%-1px)]` | 높이 고정 제거 후 `min-h-11`~`min-h-12` 도톰한 캡슐 버튼 적용 |
| `no-glassmorphism` | `backdrop-blur*` | 불투명 단색 표면과 1px 경계선으로 대체 |
| `no-pulsing-dot` | 정적 문구 옆 `animate-pulse` 점 | 장식 펄스 제거, 실제 상태만 평문 표기 |
| `no-kicker-ordinal` | `01 · ORIGIN`, `RECEIPT ID`, `DISPATCH INTAKE` 등 영문 키커 | 제목으로 바로 시작, 불필요한 번호와 영문 라벨 제거 |
| `no-springy-hover` | `hover:-translate-y-*`, `hover:scale-*`, `transition-all` | 명시적 `transition-colors`와 배경·테두리 변화만 유지 |
| `no-default-ai-font` | `Geist`, `Inter`, `Space_Grotesk` 기본 템플릿 폰트 | 한글과 영문 균형이 좋은 단일 산세리프(`Pretendard Variable`) 사용 |
| `plain-korean-jargon` | 딱딱한 전문어, 관공서·군사투, 번역투, 불필요한 영문 음차 | 처음 방문한 사람도 한 번에 읽히는 일상 한국어로 교체 |

## 저장소 구성

| 파일 | 설명 |
| --- | --- |
| `SKILL.md` | 통합 스킬 정의, 제작/검수 모드 분기, 충돌 우선순위, 완료 게이트 |
| `references/craft-rules.md` | 14개 규칙 상세 기준, 수동 구조 점검표, 쉬운 한국어 치환표 |
| `references/studio-art-direction.md` | Gemini Nano Banana 3D 촉각적 스튜디오 에셋 생성 공식 (제작 모드 전용) |
| `scripts/audit.mjs` | 의존성 없는 14개 규칙 스캐너 및 `kill-ai-slop` CLI 연계 스크립트 |
| `assets/cover.png` | `design-pro` 기준으로 제작한 16:9 저장소 소개 표지 이미지 |
| `LICENSE` | MIT 라이선스 |

## 라이선스

MIT License. 자세한 내용은 [LICENSE](./LICENSE)를 참고하십시오.
