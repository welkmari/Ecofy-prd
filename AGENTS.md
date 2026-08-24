# Ecofy — Engineering Harness

## Required architecture source

Read `AI_HARNESS_ARCH.md` before modifying application code. It is the official
source for architecture, dependency boundaries, data flow, UI constraints, and
parallel-agent guardrails. If this file conflicts with it, follow
`AI_HARNESS_ARCH.md` for architecture and report the conflict.

## Purpose

Ecofy is a React Native personal-finance application. This file is the shared
operating guide for contributors and AI agents. Product and repository
instructions written here take precedence over assumptions inferred from
prototypes, generated HTML, screenshots, or external documents.

## Current repository state

- The repository is in its initial documentation phase.
- The Stitch export is a visual reference, not production source code.
- Do not copy generated HTML or Tailwind markup into the React Native app.
- Do not fabricate backend behavior from static screens.

## Product scope observed in the prototype

The prototype currently shows these mobile areas in light and dark themes:

- financial dashboard and balance summary;
- transaction history and account filters;
- monthly budgets by category;
- physical and virtual card management;
- investment portfolio and market indicators;
- profile, security, notifications, privacy, and support.

Names, amounts, institutions, market data, and dates shown in the prototype are
sample content until product requirements say otherwise.

## Proposed technical baseline

Unless an accepted architecture decision says otherwise, prefer:

- React Native with Expo and TypeScript;
- Expo Router for file-based navigation;
- accessibility and localization from the first reusable components;
- design tokens shared by light and dark themes;
- domain-oriented modules instead of organizing all code only by file type;
- generated native projects only when a native requirement justifies them.

This baseline is a proposal until the team accepts it. Authentication, backend,
financial-data providers, state management, persistence, analytics, and CI/CD
remain open decisions.

## Bootstrap commands

The current Expo documentation recommends Node.js LTS and the default Expo
template, which includes TypeScript and Expo Router. During the documented SDK
57 transition, choose the target explicitly:

```powershell
npx create-expo-app@latest . --template default@sdk-57 --no-agents-md
npx expo start
```

Use an SDK compatible with the team's physical-device testing strategy. Do not
run the bootstrap command until the team confirms the Expo SDK and package
manager. The `--no-agents-md` option protects this repository-specific harness.

Common development commands after initialization:

```powershell
npm start
npm run android
npm run ios
npm run web
```

iOS simulator builds require macOS and Xcode. Android emulator builds require
Android Studio; Expo Go can be used where its SDK and native-module limits fit.

## Architecture decision process

- Record material decisions as ADRs under `docs/adr/`.
- State context, decision, consequences, and alternatives considered.
- Do not silently introduce a framework, provider, or cross-cutting pattern.
- Keep prototype observations separate from accepted product requirements.
- Prefer reversible choices while product and integration requirements mature.

## Git workflow

- Never work directly on `main`.
- Routine local branch operations are pre-authorized when needed for the task.
- Before editing, inspect the worktree and preserve unrelated contributor work.
- Name branches for purpose and affected area, not for the person or agent.
- Do not use `codex/`, personal names, or AI-identifying prefixes.
- Recommended branch format: `<type>/<scope>-<short-description>`.
- Examples: `docs/engineering-harness`, `feat/dashboard-summary`,
  `fix/budgets-progress`.
- Keep changes focused and reviewable.
- Do not push, merge, rebase shared branches, or open a pull request unless the
  user explicitly requests it.

## Commit semantics

Use Conventional Commits:

```text
<type>(<scope>): <imperative summary>
```

Allowed common types include `feat`, `fix`, `docs`, `refactor`, `test`,
`chore`, `build`, `ci`, `perf`, `style`, and `revert`.

- Always include a meaningful scope when one can be identified.
- Describe what the change does and where it acts.
- Keep the complete commit message at or below 80 words.
- Do not add `Co-authored-by` trailers.
- Do not mention Codex, Claude, an AI agent, or the tool that produced the work.
- Do not create a commit unless the user asks for one.

## Context and token efficiency

- Reuse repository facts and file contents already established in the current
  task; do not reread them merely as a reminder.
- Prefer targeted searches, narrow file reads, and incremental diffs over broad
  repository scans.
- Do not run periodic or speculative `git fetch`, `git pull`, status checks, or
  remote lookups. Refresh remote state only when the task actually depends on it.
- After changing a file, verify only the affected surface and risk boundaries.
- Avoid repeating unchanged command output or previously reported findings.
- Reinspect when external state may have changed, another contributor may have
  edited the same area, or correctness requires fresh evidence.

Example:

```text
docs(architecture): define initial Expo decision boundaries
```

## Implementation rules

- Use strict TypeScript; avoid `any` unless a documented boundary requires it.
- Keep domain logic independent from screen rendering when practical.
- Never commit secrets, credentials, tokens, or real financial information.
- Treat monetary values as decimal-safe domain values, never binary floats for
  financial calculations.
- Store and transmit dates, currencies, and locales explicitly.
- Include loading, empty, error, offline, and privacy-sensitive states in flows.
- Use semantic accessibility labels and adequate touch targets.
- Add tests proportional to the risk and behavior changed.
- Run relevant formatting, type checking, linting, and tests before handoff.

## Security and financial-data boundaries

- The prototype does not authorize real banking, brokerage, or card operations.
- Never log balances, transaction details, tokens, or personally identifiable
  information.
- Authentication and sensitive storage require an explicit threat-model review.
- Card numbers, credentials, and regulated financial data must not be persisted
  without an approved provider and compliance design.
- Destructive or money-moving actions require confirmation, idempotency, audit
  trails, and server-side authorization in the eventual product design.

## Agent handoff

Every completed task should report:

- outcome and affected area;
- files changed;
- verification performed and its result;
- assumptions or open decisions;
- any next step that requires team approval.
