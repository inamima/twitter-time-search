# AGENTS.md

This file defines the working conventions for coding agents in this repository.

## Scope

- This project is a Vite + React + TypeScript app.
- The canonical migration baseline is on branch `original`.

## Development Commands

- Install dependencies: `npm install`
- Start dev server: `npm run dev`
- Build: `npm run build`
- Lint: `npm run lint`
- Test: `npm test -- --runInBand`

## Code Guidelines

- Keep changes small and focused.
- Prefer TypeScript strictness and avoid `any` unless unavoidable.
- Preserve existing behavior for:
  - search query generation in `src/lib.ts`
  - history persistence in `src/state.ts`
- Do not commit generated artifacts unless explicitly requested.

## Validation Before Commit

- Ensure `npm run lint` passes.
- Ensure `npm test -- --runInBand` passes.
- Ensure `npm run build` passes.
