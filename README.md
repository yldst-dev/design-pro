# strict-deslop

`kill-ai-slop`을 기반으로 동작하는 엄격한 웹 UI 검수 및 정리용 Agent Skill입니다.

기본 35개 패턴 검사(`kill-ai-slop`) 위에 고정폭 글꼴 금지, 자간(`tracking-*`) 요소 제거, 100% 무그림자(Shadowless), 촘촘한 비례 숫자, 도톰한 캡슐 탭 버튼, 중간점(`·`) 특수기호 금지, 쉬운 한국어 문구 기준까지 한 번에 검출하고 정리합니다.

## 필수 의존성

이 스킬은 **`kill-ai-slop`** 스킬에 의존합니다.

- 선행 설치 저장소: `https://github.com/yetone/kill-ai-slop`
- `scripts/audit.mjs` 실행 시 표준 스킬 경로(`~/.gemini/config/skills/kill-ai-slop`, `~/.claude/skills/kill-ai-slop`, `~/.agents/skills/kill-ai-slop`, 또는 상위 형제 폴더 `../kill-ai-slop`)에서 `kill-ai-slop/scripts/scan.mjs`를 자동 탐색해 함께 실행합니다.

## 설치 방법

### 1. 에이전트에 바로 설치 요청

사용 중인 코딩 에이전트에 아래 내용을 붙여 넣어 설치할 수 있습니다.

```text
먼저 https://github.com/yetone/kill-ai-slop 의 skill 폴더를 kill-ai-slop 스킬로 설치하고,
이어서 https://github.com/<your-username>/strict-deslop 저장소를 strict-deslop 스킬로 설치해 줘.
```

### 2. 수동 설치

```bash
git clone https://github.com/yetone/kill-ai-slop
git clone https://github.com/<your-username>/strict-deslop

# Antigravity 글로벌 스킬 경로 예시
cp -r kill-ai-slop/skill ~/.gemini/config/skills/kill-ai-slop
cp -r strict-deslop ~/.gemini/config/skills/strict-deslop

# 프로젝트 단위 스킬 경로 예시
mkdir -p .agents/skills
cp -r kill-ai-slop/skill .agents/skills/kill-ai-slop
cp -r strict-deslop .agents/skills/strict-deslop
```

외부 npm 패키지나 빌드 과정 없이 Node.js 내장 모듈만으로 즉시 동작합니다.

## 사용 방법

스킬이 등록된 상태에서 에이전트에 아래처럼 요청합니다.

```text
/strict-deslop 으로 현재 프로젝트 검수하고 검출된 항목 정리해 줘.
```

스캐너 스크립트만 단독으로 실행해 코드 상태를 확인할 수도 있습니다.

```bash
# kill-ai-slop 연계 포함 전체 검사
node scripts/audit.mjs path/to/src

# JSON 형식으로 출력
node scripts/audit.mjs path/to/src --json

# kill-ai-slop 스캐너 경로 직접 지정
node scripts/audit.mjs path/to/src --kill-ai-slop=/path/to/kill-ai-slop/scripts/scan.mjs

# strict-deslop 14개 규칙만 단독 실행
node scripts/audit.mjs path/to/src --skip-companion

# 내장 자체 테스트 실행
node scripts/audit.mjs --self-test
```

## 자동 검출 규칙 (14종)

| 규칙 ID | 검출 대상 | 개선 기준 |
| --- | --- | --- |
| `no-mono-font` | `font-mono`, `JetBrains_Mono`, `Geist_Mono`, `--font-mono`, `monospace` | 코드 블록 외 고정폭 글꼴 전면 제거, 기본 산세리프 통일 |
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
| `SKILL.md` | 스킬 정의, `kill-ai-slop` 의존성 선언, 검수 및 수정 절차 |
| `references/rules.md` | 14개 규칙 상세 기준과 쉬운 한국어 치환표 |
| `scripts/audit.mjs` | 의존성 없는 자동 검사 및 `kill-ai-slop` 연계 실행 스크립트 |
| `LICENSE` | MIT 라이선스 |

## 라이선스

MIT License. 자세한 내용은 [LICENSE](./LICENSE)를 참고하십시오.
