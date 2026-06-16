# Workstation Ergonomics Assessment

A Next.js website for checking whether a physical desk workstation is set up correctly. It provides a guided ergonomics checklist, saves progress in the browser, calculates readiness scores, and produces a prioritized action plan.

## Requirements

- Node.js 20 or newer
- npm 10 or newer

This project is a JavaScript/TypeScript Next.js app. Its app dependencies are managed with `npm` and the committed `package-lock.json`.

`uv` is a Python dependency manager, so it is not used to install or lock the Next.js, React, or browser UI dependencies in this project. If a Python backend or tooling layer is added later, `uv` should be used for that Python environment.

## Install

```powershell
npm install
```

## Run Locally

```powershell
npm run dev
```

Then open:

```text
http://localhost:3000
```

If port `3000` is already in use, run:

```powershell
npm run dev -- -p 3001
```

Then open:

```text
http://localhost:3001
```

## Build

```powershell
npm run build
```

## Production Preview

After building:

```powershell
npm run start
```

## Lint

```powershell
npm run lint
```

## App Notes

- Assessment answers are stored in `localStorage` on the same browser and device.
- No account, backend, database, or network storage is used.
- Checklist content, weights, and recommended fixes live in `lib/assessment.ts`.
- The site is a self-assessment aid, not medical advice or a workplace compliance determination.
