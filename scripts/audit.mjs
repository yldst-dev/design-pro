#!/usr/bin/env node

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const SKIP_DIRS = new Set([
  "node_modules",
  ".git",
  ".next",
  "dist",
  "build",
  "out",
  "coverage",
  "vendor",
]);

const SCAN_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".css",
  ".html",
  ".vue",
  ".svelte",
  ".astro",
  ".md",
  ".mdx",
]);

const RULES = [
  {
    id: "no-mono-font",
    label: "Monospace font usage outside code",
    fix: "Use the primary sans font with proportional numerals instead of monospace",
    regex:
      /\b(?:font-mono|JetBrains_Mono|Geist_Mono|Fira_Code|IBM_Plex_Mono|Roboto_Mono|Source_Code_Pro|ui-monospace|monospace)\b|--font-mono\b/g,
  },
  {
    id: "no-tracking-class",
    label: "Tailwind tracking-* utility in markup or styles",
    fix: "Remove tracking-* utilities from JSX; keep optical heading or metric kerning in global CSS only",
    regex:
      /\btracking-(?:(?:tighter|tight|normal|wide|wider|widest)\b|\[[^\]]+\])/g,
  },
  {
    id: "shadowless",
    label: "Drop shadow violating shadowless design",
    fix: "Remove all shadow-* utilities and separate layers with surface tone and 1px borders",
    regex:
      /\b(?:shadow-(?:(?:2xs|xs|sm|md|lg|xl|2xl|inner)\b|\[[^\]]+\])|drop-shadow(?:-\[[^\]]+\]|-[a-z0-9]+\b|\b)|box-shadow\b)|(?<=class(?:Name)?=["'`][^"'`]*\s)shadow(?=\s|["'`])/g,
  },
  {
    id: "no-loose-tabular-nums",
    label: "Monospace-wide tabular-nums on display or UI figures",
    fix: "Use proportional-nums and tight CSS optical spacing (.metric-figure) outside multi-row data tables",
    regex: /\btabular-nums\b/g,
  },
  {
    id: "no-spaced-ratio",
    label: "Loose spaced numeric ratio around slash",
    fix: "Write compact ratios without wide spaces around slashes (e.g. 1/4 instead of 1 / 4)",
    regex: /(?:\d|\})\s+\/\s+(?:\d|\{)/g,
  },
  {
    id: "no-interpunct-separator",
    label: "Interpunct or middot separator glyph in UI copy",
    fix: "Replace · / • / ・ separators with natural plain phrasing or flex gap layout spacing",
    regex: /[·•・∙‧]/g,
  },
  {
    id: "no-skinny-tabs",
    label: "Squished height lock on segmented tab list or trigger",
    fix: "Remove h-8 / h-[calc(100%-1px)] locks and give tab triggers plump min-h-11/12 padding",
    regex: /\b(?:group-data-horizontal\/tabs:h-[678]|h-\[calc\(100%-1px\)\])\b/g,
  },
  {
    id: "no-glassmorphism",
    label: "Backdrop blur glassmorphism",
    fix: "Use a crisp solid matte surface and hairline border instead of backdrop-blur",
    regex: /\bbackdrop-blur(?:-[a-z0-9\[\]]+)?\b/g,
  },
  {
    id: "no-pulsing-dot",
    label: "Pulsing decorative status dot",
    fix: "Remove animate-pulse; communicate real state with plain text",
    regex: /\banimate-pulse\b/g,
  },
  {
    id: "no-kicker-ordinal",
    label: "Decorative numbered or uppercase English kicker",
    fix: "Start sections directly with the heading; remove decorative 01/02 English kickers",
    regex:
      /\b0[1-9]\s*[·•\/\-]\s*[A-Z]{2,}|\b(?:DISPATCH INTAKE|RECEIPT ID|VERIFIED RECORDS|KIVOTOS STANDARD)\b/g,
  },
  {
    id: "no-springy-hover",
    label: "Springy hover lift/scale or transition-all",
    fix: "Use explicit transition-colors or transition-opacity without card lift or scale",
    regex: /\b(?:hover:-?translate-y-[^\s"'`>]+|hover:scale-[^\s"'`>]+|transition-all)\b/g,
  },
  {
    id: "no-default-ai-font",
    label: "Default AI template font import",
    fix: "Use a single deliberate Korean-native sans typeface such as Pretendard Variable",
    regex:
      /\b(?:Geist|Space_Grotesk|Inter)\s*\(|import\s*\{[^}]*\b(?:Geist|Space_Grotesk|Inter)\b[^}]*\}\s*from\s*["']next\/font|--font-(?:geist|inter|space-grotesk)\b/g,
  },
  {
    id: "plain-korean-jargon",
    label: "Difficult jargon, bureaucratic phrasing, or awkward translationese",
    fix: "Rewrite into plain everyday Korean understandable in one read",
    regex:
      /(?:예외 마비율|판단 보류율|현장 실측|추측성 보고|비정규 보급망|역설계|수요처|즉시 가설|즉석 가설|초동 대응|원시 데이터|단일 해법|시스템으로 이식|과업의 무게|정제된 보고서|비식별 관리|직통 회선|회신합니다|사막화 권역|폐선로 지반|전력 파형|쇄빙 바지선|설상 견인|비축량|가정 폐기|백지화|프로토콜|레코드)/g,
  },
];

function collectFiles(targetPath) {
  const stat = fs.statSync(targetPath);
  if (stat.isFile()) {
    return [targetPath];
  }

  const results = [];
  const entries = fs.readdirSync(targetPath, { withFileTypes: true });
  for (const entry of entries) {
    if (SKIP_DIRS.has(entry.name)) {
      continue;
    }
    const fullPath = path.join(targetPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(fullPath));
    } else if (
      entry.isFile() &&
      SCAN_EXTENSIONS.has(path.extname(entry.name).toLowerCase())
    ) {
      results.push(fullPath);
    }
  }
  return results.sort();
}

function getLineNumber(content, offset) {
  let line = 1;
  for (let i = 0; i < offset; i += 1) {
    if (content.charCodeAt(i) === 10) {
      line += 1;
    }
  }
  return line;
}

function scanContent(filePath, content, rootDir) {
  const findings = [];
  const lines = content.split(/\r?\n/);
  const relativePath = path.relative(rootDir, filePath) || path.basename(filePath);
  const seenTrackingSpanLines = new Set();

  const multilineSpanRegex = /<span\b[\s\S]*?>/g;
  let spanMatch;
  while ((spanMatch = multilineSpanRegex.exec(content)) !== null) {
    const tagText = spanMatch[0];
    const trackingOffset = tagText.search(/\btracking-[^\s"'`>}]+/);
    if (trackingOffset !== -1) {
      const lineNum = getLineNumber(content, spanMatch.index + trackingOffset);
      seenTrackingSpanLines.add(lineNum);
      findings.push({
        ruleId: "no-tracking-span",
        label: "Tracking utility directly on span element",
        fix: "Remove tracking-* from span elements completely",
        file: relativePath,
        line: lineNum,
        match: tagText.slice(trackingOffset).split(/[\s"'`>}]/)[0],
        snippet: (lines[lineNum - 1] ?? "").trim().slice(0, 120),
      });
    }
  }

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const lineNum = index + 1;
    for (const rule of RULES) {
      if (rule.id === "no-tracking-class" && seenTrackingSpanLines.has(lineNum)) {
        continue;
      }
      rule.regex.lastIndex = 0;
      const match = rule.regex.exec(line);
      if (match) {
        findings.push({
          ruleId: rule.id,
          label: rule.label,
          fix: rule.fix,
          file: relativePath,
          line: lineNum,
          match: match[0],
          snippet: line.trim().slice(0, 120),
        });
      }
    }
  }

  return findings;
}

function scanDirectory(rootDir) {
  const files = collectFiles(rootDir);
  const findings = [];
  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");
    findings.push(...scanContent(file, content, rootDir));
  }
  return { fileCount: files.length, findings };
}

function resolveKillAiSlopScanner(explicitPath) {
  const scriptDir = path.dirname(fileURLToPath(import.meta.url));
  const homeDir = os.homedir();
  const candidates = [
    explicitPath,
    process.env.KILL_AI_SLOP_SCANNER,
    path.resolve(scriptDir, "../../kill-ai-slop/scripts/scan.mjs"),
    path.join(homeDir, ".gemini/config/skills/kill-ai-slop/scripts/scan.mjs"),
    path.join(homeDir, ".claude/skills/kill-ai-slop/scripts/scan.mjs"),
    path.join(homeDir, ".agents/skills/kill-ai-slop/scripts/scan.mjs"),
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}

function runCompanionScanner(scannerPath, targetDir, asJson) {
  const args = [scannerPath, targetDir];
  if (asJson) {
    args.push("--json");
  }
  const result = spawnSync(process.execPath, args, {
    encoding: "utf8",
  });
  return {
    scannerPath,
    status: result.status ?? 0,
    stdout: (result.stdout ?? "").trim(),
    stderr: (result.stderr ?? "").trim(),
  };
}

function runSelfTest() {
  const dirtySample = [
    'import { Geist, JetBrains_Mono } from "next/font/google";',
    '<span className="font-mono tracking-wider">RECEIPT ID</span>',
    '<h2 className="tracking-[-0.03em]">사막 지역 · 특수 운송</h2>',
    '<div className="rounded-3xl shadow-2xl backdrop-blur-md hover:-translate-y-1 transition-all">',
    '<div className="group-data-horizontal/tabs:h-8 h-[calc(100%-1px)] tabular-nums">{step} / {total}</div>',
    '<span className="animate-pulse" />',
    "<p>01 · ORIGIN</p>",
    "<p>원시 데이터를 현장 실측해 대체 라인을 즉시 가설합니다.</p>",
  ].join("\n");

  const dirtyHits = scanContent("sample.tsx", dirtySample, ".");
  const hitIds = new Set(dirtyHits.map((hit) => hit.ruleId));

  assert.ok(hitIds.has("no-tracking-span"), "Expected rule no-tracking-span to trigger");
  for (const rule of RULES) {
    assert.ok(hitIds.has(rule.id), `Expected rule ${rule.id} to trigger`);
  }

  const standaloneShadowSample =
    '<div className="rounded-2xl shadow shadow-[0_8px_24px_rgba(0,0,0,0.08)] bg-white" />';
  const standaloneShadowHits = scanContent("shadow.tsx", standaloneShadowSample, ".");
  assert.ok(
    standaloneShadowHits.some((hit) => hit.ruleId === "shadowless"),
    "Expected standalone and arbitrary Tailwind shadow class detection"
  );

  const multilineSpanSample = '<span\n  className="text-sm tracking-[-0.02em]"\n>test</span>';
  const multilineHits = scanContent("multi.tsx", multilineSpanSample, ".");
  assert.equal(multilineHits.length, 1, "Expected multiline tracking span detection");
  assert.equal(multilineHits[0].ruleId, "no-tracking-span");
  assert.equal(multilineHits[0].line, 2);

  const cleanSample = [
    '<section className="rounded-3xl border border-black/[0.08] bg-white p-8 shadow-none">',
    '  <h2 className="text-3xl font-semibold text-[#111318]">사막 지역 특수 운송</h2>',
    '  <p className="metric-figure text-base text-[#686E78]">1/4 단계, 15분 안에 담당자가 연락드립니다.</p>',
    "</section>",
  ].join("\n");

  const cleanHits = scanContent("clean.tsx", cleanSample, ".");
  assert.equal(cleanHits.length, 0, `Expected 0 hits on clean sample, got ${cleanHits.length}`);

  console.log(`self-test passed (${RULES.length + 1} rules verified)`);
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes("--self-test")) {
    runSelfTest();
    return;
  }

  const asJson = args.includes("--json");
  const skipCompanion = args.includes("--skip-companion");
  const explicitCompanionArg = args.find((arg) => arg.startsWith("--kill-ai-slop="));
  const explicitCompanion = explicitCompanionArg
    ? explicitCompanionArg.slice("--kill-ai-slop=".length)
    : null;
  const targetArg = args.find((arg) => !arg.startsWith("--"));

  if (!targetArg) {
    console.error(
      "Usage: node audit.mjs <directory-or-file> [--json] [--skip-companion] [--kill-ai-slop=<path>] [--self-test]"
    );
    process.exit(2);
  }

  const resolvedRoot = path.resolve(targetArg);
  const { fileCount, findings } = scanDirectory(resolvedRoot);

  let companionResult = null;
  if (!skipCompanion) {
    const companionPath = resolveKillAiSlopScanner(explicitCompanion);
    if (companionPath) {
      companionResult = runCompanionScanner(companionPath, resolvedRoot, asJson);
    } else {
      companionResult = { missing: true };
    }
  }

  if (asJson) {
    let parsedCompanion = null;
    if (companionResult && !companionResult.missing && companionResult.stdout) {
      try {
        parsedCompanion = JSON.parse(companionResult.stdout);
      } catch {
        parsedCompanion = { raw: companionResult.stdout };
      }
    }
    console.log(
      JSON.stringify(
        {
          root: resolvedRoot,
          fileCount,
          strictFindings: findings,
          companionKillAiSlop: companionResult?.missing
            ? { installed: false, installUrl: "https://github.com/yetone/kill-ai-slop" }
            : parsedCompanion,
        },
        null,
        2
      )
    );
    process.exit(findings.length > 0 ? 1 : 0);
  }

  if (!skipCompanion) {
    if (companionResult?.missing) {
      console.log(
        "companion [kill-ai-slop]: not found (install from https://github.com/yetone/kill-ai-slop for full 35-tell base scan)\n"
      );
    } else if (companionResult?.stdout) {
      console.log("=== companion [kill-ai-slop] ===");
      console.log(companionResult.stdout);
      console.log("");
    }
  }

  console.log("=== strict-deslop ===");
  console.log(`strict-deslop — scanned ${fileCount} files under ${resolvedRoot}`);
  if (findings.length === 0) {
    console.log("PASS: 0 strict violations detected.");
    process.exit(0);
  }

  const grouped = new Map();
  for (const item of findings) {
    if (!grouped.has(item.ruleId)) {
      grouped.set(item.ruleId, []);
    }
    grouped.get(item.ruleId).push(item);
  }

  for (const [ruleId, items] of grouped.entries()) {
    console.log(`\n[${ruleId}] ${items[0].label} (${items.length}) -> ${items[0].fix}`);
    for (const item of items) {
      console.log(`  ${item.file}:${item.line}  ${item.snippet}`);
    }
  }

  console.log(`\nFAIL: ${grouped.size} groups, ${findings.length} hits.`);
  process.exit(1);
}

main();
